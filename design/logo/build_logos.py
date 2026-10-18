#!/usr/bin/env python3
"""Generates the Soul Sanchari logo options as self-contained SVGs (type converted
to outlines, so no fonts are needed to view or use them).

  python3 -m venv .venv && .venv/bin/pip install fonttools brotli uharfbuzz
  .venv/bin/python design/logo/build_logos.py

Writes design/logo/options/*.svg and design/logo/options/preview.html.
"""
import io
import math
import os

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
FONTS = os.path.join(ROOT, "src", "assets", "fonts")
OUT = os.path.join(os.path.dirname(__file__), "options")

GREEN, GREEN_DEEP, GOLD, TERRA = "#173f35", "#0f2a23", "#c69b54", "#a7472a"
CREAM, INK = "#f7f1e8", "#22170f"


def num(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Face:
    def __init__(self, filename):
        tt = TTFont(os.path.join(FONTS, filename))
        tt.flavor = None
        buf = io.BytesIO()
        tt.save(buf)
        self.data = buf.getvalue()
        self.tt = TTFont(io.BytesIO(self.data))
        self.gs = self.tt.getGlyphSet()
        self.order = self.tt.getGlyphOrder()
        self.upem = self.tt["head"].unitsPerEm
        self.hb = hb.Font(hb.Face(self.data))

    def glyphs(self, text, size, tracking=0.0):
        """Shaped glyphs: [{name, adv, bounds, xo, yo}] in pixels at `size`."""
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hb, buf, {"kern": True, "liga": True})
        s = size / self.upem
        out = []
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            name = self.order[info.codepoint]
            bp = BoundsPen(self.gs)
            self.gs[name].draw(bp)
            b = bp.bounds
            bounds = None if b is None else (b[0] * s, -b[3] * s, b[2] * s, -b[1] * s)
            out.append(dict(name=name, adv=pos.x_advance * s + tracking, bounds=bounds, xo=pos.x_offset * s, yo=-pos.y_offset * s))
        return out

    def draw(self, g, size, tx=0.0, ty=0.0):
        """SVG path data for one shaped glyph, placed with its origin at (tx, ty)."""
        s = size / self.upem
        pen = SVGPathPen(self.gs, ntos=num)
        self.gs[g["name"]].draw(TransformPen(pen, (s, 0, 0, -s, tx + g["xo"], ty + g["yo"])))
        return pen.getCommands()

    def line(self, text, size, x=0.0, y=0.0, tracking=0.0):
        """One outlined line. Returns (d, width, (minx, miny, maxx, maxy))."""
        parts, cx = [], x
        bx0 = by0 = 1e9
        bx1 = by1 = -1e9
        for g in self.glyphs(text, size, tracking):
            d = self.draw(g, size, cx, y)
            if d:
                parts.append(d)
            b = g["bounds"]
            if b:
                bx0, by0 = min(bx0, cx + b[0]), min(by0, y + b[1])
                bx1, by1 = max(bx1, cx + b[2]), max(by1, y + b[3])
            cx += g["adv"]
        return " ".join(parts), cx - x - tracking, (bx0, by0, bx1, by1)


CORM_600 = Face("cormorant-garamond-latin-600-normal.woff2")
CORM_500 = Face("cormorant-garamond-latin-500-normal.woff2")
CORM_500I = Face("cormorant-garamond-latin-500-italic.woff2")
INTER_600 = Face("inter-latin-600-normal.woff2")


def svg(w, h, body, title, bg=None, defs=""):
    rect = f'<rect width="{num(w)}" height="{num(h)}" fill="{bg}"/>' if bg else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {num(w)} {num(h)}" width="{num(w)}" height="{num(h)}" '
        f'role="img" aria-label="{title}"><title>{title}</title>{f"<defs>{defs}</defs>" if defs else ""}{rect}{body}</svg>'
    )


# ---------------------------------------------------------------------------
# Geometry helpers
# ---------------------------------------------------------------------------
def bez(p0, p1, p2, p3, t):
    u = 1 - t
    return (
        u**3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t**3 * p3[0],
        u**3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t**3 * p3[1],
    )


def tapered_ribbon(segments, w0, w1, power=1.7, n=60):
    """Polygon for a road along chained cubics, wide at the start and narrow at the end."""
    pts = []
    for seg in segments:
        for i in range(n):
            pts.append(bez(*seg, i / n))
    pts.append(bez(*segments[-1], 1.0))
    left, right = [], []
    total = len(pts) - 1
    for i, p in enumerate(pts):
        a, b = pts[max(i - 1, 0)], pts[min(i + 1, total)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1
        nx, ny = -dy / ln, dx / ln
        t = i / total
        half = (w1 + (w0 - w1) * (1 - t) ** power) / 2
        left.append((p[0] + nx * half, p[1] + ny * half))
        right.append((p[0] - nx * half, p[1] - ny * half))
    poly = left + right[::-1]
    return "M" + " L".join(f"{num(x)} {num(y)}" for x, y in poly) + "Z", pts


def road_dashes(pts, w0, w1, power=1.7, start=0.08, gap=0.14, length=0.07, width_ratio=0.12):
    dashes, total = [], len(pts) - 1
    t = start
    while t + length < 0.9:
        i0, i1 = int(t * total), int((t + length) * total)
        seg = pts[i0 : i1 + 1]
        mid_t = (i0 + i1) / 2 / total
        half = (w1 + (w0 - w1) * (1 - mid_t) ** power) * width_ratio / 2
        left, right = [], []
        for j, p in enumerate(seg):
            a, b = seg[max(j - 1, 0)], seg[min(j + 1, len(seg) - 1)]
            dx, dy = b[0] - a[0], b[1] - a[1]
            ln = math.hypot(dx, dy) or 1
            nx, ny = -dy / ln, dx / ln
            left.append((p[0] + nx * half, p[1] + ny * half))
            right.append((p[0] - nx * half, p[1] - ny * half))
        poly = left + right[::-1]
        dashes.append("M" + " L".join(f"{num(x)} {num(y)}" for x, y in poly) + "Z")
        t += gap
    return " ".join(dashes)


# ---------------------------------------------------------------------------
# Marks (each returns (svg_group, width, height))
# ---------------------------------------------------------------------------
def mark_trail(fg=GREEN, sun=GOLD, start=TERRA):
    """Option 1: a single continuous S-shaped trail that ends in a rising sun."""
    r, cx, sw = 12.6, 32, 7.2
    a0 = math.radians(-34)
    p0 = (cx + r * math.cos(a0), 22 + r * math.sin(a0))
    a1 = math.radians(150)
    p1 = (cx + r * math.cos(a1), 46 + r * math.sin(a1))
    d = (
        f"M{num(p0[0])} {num(p0[1])} A{r} {r} 0 1 0 {cx} 34 "
        f"A{r} {r} 0 1 1 {num(p1[0])} {num(p1[1])}"
    )
    body = (
        f'<path d="{d}" fill="none" stroke="{fg}" stroke-width="{sw}" stroke-linecap="round"/>'
        f'<circle cx="{num(p0[0] + 2.2)}" cy="{num(p0[1] - 1.6)}" r="6.6" fill="{sun}"/>'
        f'<circle cx="{num(p1[0] - 0.4)}" cy="{num(p1[1] + 0.2)}" r="3.4" fill="{start}"/>'
    )
    return body, 64, 64


def arch_open(w, h, inset=0.0):
    """The arch outline without its bottom edge, so it reads as a doorway."""
    x0, x1 = inset, w - inset
    r = (x1 - x0) / 2
    return f"M{num(x0)} {num(h)}V{num(inset + r)}A{num(r)} {num(r)} 0 0 1 {num(x1)} {num(inset + r)}V{num(h)}"


def arch_path(w, h, inset=0.0):
    x0, x1 = inset, w - inset
    top = inset
    r = (x1 - x0) / 2
    return (
        f"M{num(x0)} {num(h - inset)}V{num(top + r)}"
        f"A{num(r)} {num(r)} 0 0 1 {num(x1)} {num(top + r)}V{num(h - inset)}Z"
    )


def mark_arch(uid="a", dark=False):
    """Option 2: a doorway arch holding a road that winds to a rising sun."""
    w, h = 56, 72
    seg = [((23, 80), (23, 66), (34, 60), (29, 46.5))]
    road, pts = tapered_ribbon(seg, 34, 1.4, power=1.0)
    dashes = road_dashes(pts, 34, 1.4, power=1.0, start=0.2, gap=0.2, length=0.1, width_ratio=0.09)
    body_fill = "#1f5546" if dark else GREEN
    far, near = ("#2f6b59", "#256050") if dark else ("#2c6252", "#1f4d40")
    clip = f'<clipPath id="{uid}-clip"><path d="{arch_path(w, h)}"/></clipPath>'
    edge = (
        f'<path d="{arch_open(w, h, 0.7)}" fill="none" stroke="{GOLD}" stroke-width="1.4"/>'
        if dark
        else f'<path d="{arch_open(w, h, 3.4)}" fill="none" stroke="{GOLD}" stroke-width=".9" opacity=".9"/>'
    )
    body = (
        f'<g clip-path="url(#{uid}-clip)">'
        f'<rect width="{w}" height="{h}" fill="{body_fill}"/>'
        f'<circle cx="28" cy="33" r="10.5" fill="{GOLD}"/>'
        f'<path d="M-2 46 C6 38 13 35 19 39.5 C25 44 29 30 36 34 C44 38 50 42 58 40 V80 H-2Z" fill="{far}"/>'
        f'<path d="M-2 54 C8 48.5 17 49.5 25 52 C35 55 46 48.5 58 52.5 V80 H-2Z" fill="{near}"/>'
        f'<path d="{road}" fill="{CREAM}"/>'
        f'<path d="{dashes}" fill="{body_fill}" opacity=".6"/>'
        f"</g>{edge}"
    )
    return clip, body, w, h


def mark_monogram(bg=GREEN, front=CREAM, back=GOLD):
    """Option 5: an SS monogram, roman over italic, in a rounded square."""
    size = 68
    g1 = CORM_600.glyphs("S", size)[0]
    g2 = CORM_500I.glyphs("S", size)[0]
    x2 = g1["adv"] * (1 - 0.30)
    x_min = min(g1["bounds"][0], x2 + g2["bounds"][0])
    x_max = max(g1["bounds"][2], x2 + g2["bounds"][2])
    y_min, y_max = min(g1["bounds"][1], g2["bounds"][1]), max(g1["bounds"][3], g2["bounds"][3])
    ox = 32 - (x_min + x_max) / 2
    oy = 32 - (y_min + y_max) / 2
    body = (
        f'<rect width="64" height="64" rx="14" fill="{bg}"/>'
        f'<path d="{CORM_600.draw(g1, size, ox, oy)}" fill="{front}"/>'
        f'<path d="{CORM_500I.draw(g2, size, ox + x2, oy)}" fill="{back}"/>'
    )
    return body, 64, 64


# ---------------------------------------------------------------------------
# Lockups
# ---------------------------------------------------------------------------
def tagline(x, y, size, color, tracking=None):
    tracking = size * 0.2 if tracking is None else tracking
    d, w, b = INTER_600.line("JOURNEYS THAT STAY WITH YOU", size, x, y, tracking)
    return f'<path d="{d}" fill="{color}"/>', w


def lockup(mark_body, mark_w, mark_h, name, text_color, tag_color, mark_scale=1.0, defs="", bg=None, title="Soul Sanchari"):
    ms = 62 / mark_h * mark_scale
    mw, mh = mark_w * ms, mark_h * ms
    size = 46
    gap = 16
    d, tw, b = CORM_600.line("SoulSanchari", size, mw + gap, 0)
    # vertical layout: name baseline and tagline under it, centred on the mark
    name_y = mh / 2 - 2
    d, tw, b = CORM_600.line("SoulSanchari", size, mw + gap, name_y)
    tag, tgw = tagline(mw + gap + 1, name_y + 17, 9.6, tag_color)
    total_w = mw + gap + max(tw, tgw) + 2
    body = (
        f'<g transform="scale({num(ms)})">{mark_body}</g>'
        f'<path d="{d}" fill="{text_color}"/>{tag}'
    )
    return svg(total_w, mh, body, title, bg, defs)


def wordmark_dot(text_color=GREEN, dot=GOLD, tag_color=TERRA, bg=None, tagline_on=True):
    """Option 3: Soul (roman) + Sanchari (italic); the i's dot becomes a rising sun."""
    size = 64
    d1, w1, b1 = CORM_600.line("Soul", size, 0, 0)
    d2, w2, b2 = CORM_500I.line("Sancharı", size, w1 + 3, 0)
    # the last glyph is the dotless i: locate it for the sun
    glyphs = CORM_500I.glyphs("Sancharı", size)
    x_i = w1 + 3 + sum(g["adv"] for g in glyphs[:-1])
    gb = glyphs[-1]["bounds"]
    cx = x_i + (gb[0] + gb[2]) / 2 + 0.8
    top = gb[1]
    r = size * 0.062
    cy = top - r * 1.9
    width = w1 + 3 + w2
    body = (
        f'<path d="{d1}" fill="{text_color}"/><path d="{d2}" fill="{text_color}"/>'
        f'<circle cx="{num(cx)}" cy="{num(cy)}" r="{num(r)}" fill="{dot}"/>'
    )
    h_top = cy - r - 3
    body_h = 0 - h_top
    height = body_h + 12
    if tagline_on:
        tag, tw = tagline(0, 24, 10.4, tag_color, 10.4 * 0.2)
        body += tag
        height = body_h + 24 + 6
    offset_y = -h_top
    return svg(width, height, f'<g transform="translate(0 {num(offset_y)})">{body}</g>', "Soul Sanchari", bg)


def seal(bg=None, ring=GREEN, text=GREEN, accent=GOLD, uid="s"):
    """Option 4: a dateline-style circular seal with the road scene at its centre."""
    D = 200
    c = D / 2
    R_text = 80
    parts = [
        f'<circle cx="{c}" cy="{c}" r="97" fill="none" stroke="{ring}" stroke-width="2.2"/>',
        f'<circle cx="{c}" cy="{c}" r="92" fill="none" stroke="{accent}" stroke-width=".9"/>',
        f'<circle cx="{c}" cy="{c}" r="55" fill="none" stroke="{accent}" stroke-width=".9"/>',
    ]

    def on_circle(face, txt, size, radius, top=True, tracking=0.0, fill=text):
        gl = face.glyphs(txt, size, tracking)
        total = sum(g["adv"] for g in gl) - tracking
        pos = -total / 2 / radius  # radians from the vertical axis
        out = []
        for g in gl:
            w = g["adv"] - tracking
            deg = math.degrees(pos + w / 2 / radius)
            d = face.draw(g, size, -w / 2, 0)
            pos += g["adv"] / radius
            if not d:
                continue
            if top:
                tf = f"translate({c} {c}) rotate({num(deg)}) translate(0 {-radius})"
            else:
                tf = f"translate({c} {c}) rotate({num(-deg)}) translate(0 {radius})"
            out.append(f'<path transform="{tf}" d="{d}" fill="{fill}"/>')
        return "".join(out)

    parts.append(on_circle(CORM_600, "SOUL SANCHARI", 25, R_text, True, 4.2))
    parts.append(on_circle(INTER_600, "JOURNEYS THAT STAY WITH YOU", 7.6, R_text + 4.5 - 0.0, False, 1.55, text))
    # centre scene, clipped to the inner circle
    clip = f'<clipPath id="{uid}-c"><circle cx="{c}" cy="{c}" r="54"/></clipPath>'
    seg = [((c + 6, c + 60), (c + 6, c + 36), (c - 24, c + 30), (c - 12, c + 12)), ((c - 12, c + 12), (c - 4, c + 2), (c + 6, c + 2), (c, c - 6))]
    road, pts = tapered_ribbon(seg, 34, 2.2)
    dashes = road_dashes(pts, 34, 2.2)
    parts.append(
        f'<g clip-path="url(#{uid}-c)">'
        f'<rect x="{c - 56}" y="{c - 56}" width="112" height="112" fill="{ring}"/>'
        f'<circle cx="{c}" cy="{c - 8}" r="19" fill="{accent}"/>'
        f'<path d="M{c - 60} {c + 4} C{c - 42} {c - 12} {c - 28} {c - 14} {c - 16} {c - 2} C{c - 6} {c + 10} {c + 4} {c - 20} {c + 20} {c - 8} C{c + 36} {c + 4} {c + 46} {c - 4} {c + 60} {c - 6} V{c + 60} H{c - 60}Z" fill="#2c6252"/>'
        f'<path d="M{c - 60} {c + 20} C{c - 36} {c + 6} {c - 14} {c + 14} {c + 6} {c + 12} C{c + 28} {c + 10} {c + 40} {c + 4} {c + 60} {c + 12} V{c + 60} H{c - 60}Z" fill="#1f4d40"/>'
        f'<path d="{road}" fill="{CREAM}"/><path d="{dashes}" fill="{ring}" opacity=".55"/></g>'
    )
    # small diamonds separating the two lines of text
    for deg in (-90 + 0, 90):
        pass
    for sign in (-1, 1):
        a = math.radians(90 * sign)
        x, y = c + 88 * math.sin(a) * 0.0 + sign * 87.5, c
        parts.append(f'<path d="M{num(x)} {num(y - 3.4)} l3.4 3.4 l-3.4 3.4 l-3.4 -3.4Z" fill="{accent}"/>')
    return svg(D, D, "".join(parts), "Soul Sanchari seal", bg, clip)


def write(name, content):
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, name), "w") as f:
        f.write(content)
    return name


def main():
    options = []

    # 1. Waypoint
    mb, mw, mh = mark_trail()
    options.append(dict(
        id="1-waypoint", title="Waypoint", blurb="One unbroken trail in the shape of an S, ending in a rising sun. Quiet, modern, and very clear at small sizes.",
        files={
            "light": lockup(mb, mw, mh, "", GREEN, TERRA),
            "dark": lockup(*mark_trail(CREAM, GOLD, "#e0b97a")[:3], "", CREAM, GOLD),
            "mark": svg(64, 64, mb, "Soul Sanchari mark"),
            "mark-dark": svg(64, 64, mark_trail(CREAM, GOLD, "#e0b97a")[0], "Soul Sanchari mark"),
        }))

    # 2. Arch
    clip, body, w, h = mark_arch("a1")
    clip2, body2, _, _ = mark_arch("a2", dark=True)
    options.append(dict(
        id="2-arch", title="The Doorway", blurb="An arch, like the doorways of temples and old havelis, opening onto a winding road and a rising sun. The most illustrative option.",
        files={
            "light": lockup(body, w, h, "", GREEN, TERRA, mark_scale=1.12, defs=clip),
            "dark": lockup(body2, w, h, "", CREAM, GOLD, mark_scale=1.12, defs=clip2),
            "mark": svg(w, h, body, "Soul Sanchari mark", defs=clip),
            "mark-dark": svg(w, h, body2, "Soul Sanchari mark", defs=clip2),
        }))

    # 3. Wordmark
    options.append(dict(
        id="3-sunrise", title="Sunrise Wordmark", blurb="Type only. “Soul” in upright serif, “Sanchari” in italic, and the dot of the i becomes a small gold sun. Closest to a magazine masthead.",
        files={
            "light": wordmark_dot(),
            "dark": wordmark_dot(CREAM, GOLD, GOLD),
            "mark": wordmark_dot(tagline_on=False),
            "mark-dark": wordmark_dot(CREAM, GOLD, GOLD, tagline_on=False),
        }))

    # 4. Seal
    s_light, s_dark = seal(uid="sl"), seal(ring=CREAM, text=CREAM, accent=GOLD, uid="sd")
    options.append(dict(
        id="4-seal", title="The Dateline Seal", blurb="A circular stamp in the manner of a postmark or a press seal, with the road scene at its centre. Works well as a sign-off on stories; needs more room than the others.",
        files={"light": s_light, "dark": s_dark, "mark": s_light, "mark-dark": s_dark}))

    # 5. Monogram
    mb5, mw5, mh5 = mark_monogram()
    options.append(dict(
        id="5-monogram", title="SS Monogram", blurb="Two S letters, one upright and one italic, overlapping in a rounded square. The best app icon and social avatar, and a confident logo on its own.",
        files={
            "light": lockup(mb5, mw5, mh5, "", GREEN, TERRA),
            "dark": lockup(mark_monogram(bg="#1f5546")[0], mw5, mh5, "", CREAM, GOLD),
            "mark": svg(64, 64, mb5, "Soul Sanchari mark"),
            "mark-dark": svg(64, 64, mark_monogram(bg="#1f5546")[0], "Soul Sanchari mark"),
        }))

    for o in options:
        for kind, content in o["files"].items():
            suffix = {"light": "logo", "dark": "logo-on-dark", "mark": "mark", "mark-dark": "mark-on-dark"}[kind]
            write(f"option-{o['id']}-{suffix}.svg", content)

    # Preview sheet
    cards = []
    for o in options:
        f = o["files"]
        n = o["id"][0]
        header_row = "" if n == "4" else f'<div class="panel cream sm header">{f["light"]}</div>'
        cards.append(
            f'<section class="opt o{n}"><h2>Option {o["id"][0]}: {o["title"]}</h2><p>{o["blurb"]}</p>'
            f'<div class="row"><div class="panel cream big">{f["light"]}</div>'
            f'<div class="panel green big">{f["dark"]}</div></div>'
            f'<div class="row small s{n}">{header_row}'
            f'<div class="panel cream mk"><span class="m64">{f["mark"]}</span><span class="m40">{f["mark"]}</span><span class="m24">{f["mark"]}</span></div>'
            f'<div class="panel green mk"><span class="m64">{f["mark-dark"]}</span><span class="m40">{f["mark-dark"]}</span><span class="m24">{f["mark-dark"]}</span></div></div></section>'
        )
    html = f"""<!doctype html><meta charset="utf-8"><title>Soul Sanchari logo options</title>
<style>
body{{margin:0;padding:48px;background:#efe7da;font:16px/1.5 Inter,system-ui,sans-serif;color:#22170f}}
h1{{font:600 34px/1.1 Georgia,serif;margin:0 0 6px}} .lead{{margin:0 0 36px;color:#4a3d33}}
.opt{{margin-bottom:56px}} h2{{font:600 26px/1.2 Georgia,serif;margin:0 0 4px}} .opt>p{{margin:0 0 14px;max-width:720px;color:#4a3d33}}
.row{{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}}
.row.small{{grid-template-columns:1.1fr .9fr .9fr}}
.panel{{border-radius:10px;display:flex;align-items:center;justify-content:center;min-height:170px;padding:24px;min-width:0;overflow:hidden}}
.cream{{background:#f7f1e8}} .green{{background:#173f35}}
.big svg{{height:auto;max-width:100%;width:auto;max-height:110px}}
.sm{{min-height:90px;justify-content:flex-start;background:#f7f1e8;border-bottom:1px solid #d9cbb8}}
.header svg{{height:40px;width:auto}}
.mk{{gap:22px}} .mk svg{{max-width:100%}} .o3 .mk{{flex-direction:column;gap:14px}} .m64 svg{{height:64px;width:auto}} .m40 svg{{height:40px;width:auto}} .m24 svg{{height:24px;width:auto}}
.o3 .big svg,.o4 .big svg{{max-height:150px}} .o4 .big svg{{max-height:190px}}
.o3 .m64 svg{{height:56px}} .o3 .m40 svg{{height:36px}} .o3 .m24 svg{{height:22px}}
.o4 .m64 svg{{height:110px}} .o4 .m40 svg{{height:64px}} .o4 .m24 svg{{height:40px}}
.row.s4{{grid-template-columns:1fr 1fr}}
.o3 .header svg{{height:44px}}
</style>
<h1>Soul Sanchari: logo options</h1><p class="lead">Each option shown large on cream and on green, then at header size and as a small mark.</p>
{"".join(cards)}"""
    with open(os.path.join(OUT, "preview.html"), "w") as fh:
        fh.write(html)
    print("wrote", len(options), "options to", OUT)


if __name__ == "__main__":
    main()
