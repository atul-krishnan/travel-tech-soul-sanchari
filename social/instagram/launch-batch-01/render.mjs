import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { batch, posts } from "./posts.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "../../..");
const outDir = path.join(__dirname, "exports");

const W = 1080;
const H = 1350;

const colors = {
  ivory: "#F7F1E8",
  ink: "#22170F",
  forest: "#173F35",
  rust: "#A7472A",
  brass: "#C69B54",
  clay: "#EAD7C1",
  mist: "#DFE8E2",
  white: "#FFFFFF",
};

const fonts = {
  serif: "Cormorant Garamond, Georgia, Times New Roman, serif",
  sans: "Inter, Arial, Helvetica, sans-serif",
};

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrapText(text, maxChars) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function textBlock({
  text,
  x,
  y,
  width,
  size,
  lineHeight,
  fill,
  family = fonts.sans,
  weight = 400,
  anchor = "start",
  letterSpacing = 0,
}) {
  const avgCharWidth = family === fonts.serif ? size * 0.49 : size * 0.53;
  const maxChars = Math.max(12, Math.floor(width / avgCharWidth));
  const lines = wrapText(text, maxChars);
  const tspans = lines
    .map((line, index) => {
      const dy = index === 0 ? 0 : lineHeight;
      return `<tspan x="${x}" dy="${dy}">${esc(line)}</tspan>`;
    })
    .join("");

  return {
    svg: `<text x="${x}" y="${y}" fill="${fill}" font-family="${family}" font-size="${size}" font-weight="${weight}" letter-spacing="${letterSpacing}" text-anchor="${anchor}">${tspans}</text>`,
    height: Math.max(size, size + (lines.length - 1) * lineHeight),
    lines,
  };
}

function pill({ x, y, text, fill, stroke, textColor }) {
  const width = Math.max(190, text.length * 10 + 42);
  return `
    <rect x="${x}" y="${y}" width="${width}" height="46" rx="23" fill="${fill}" stroke="${stroke}" stroke-width="1"/>
    <text x="${x + 21}" y="${y + 30}" fill="${textColor}" font-family="${fonts.sans}" font-size="18" font-weight="700" letter-spacing="0">${esc(text)}</text>
  `;
}

function frameSvg({ post, slide, slideIndex, total, variant }) {
  const isCover = slideIndex === 0;
  const dark = variant === "dark";
  const fg = dark ? colors.ivory : colors.ink;
  const muted = dark ? "rgba(247,241,232,0.74)" : "rgba(34,23,15,0.68)";
  const eyebrowColor = dark ? colors.brass : colors.rust;
  const topY = isCover || dark ? 116 : 475;
  const number = `${String(slideIndex + 1).padStart(2, "0")}/${String(total).padStart(2, "0")}`;
  const headerFill = dark || !isCover ? colors.ivory : colors.forest;
  const headerMuted = dark || !isCover ? "rgba(247,241,232,0.76)" : "rgba(34,23,15,0.55)";

  let y = topY;
  const parts = [];

  parts.push(`
    <text x="78" y="78" fill="rgba(0,0,0,0.28)" font-family="${fonts.serif}" font-size="34" font-weight="700">${esc(batch.brand)}</text>
    <text x="76" y="76" fill="${headerFill}" font-family="${fonts.serif}" font-size="34" font-weight="700">${esc(batch.brand)}</text>
    <text x="1006" y="78" fill="rgba(0,0,0,0.26)" font-family="${fonts.sans}" font-size="18" font-weight="700" text-anchor="end">${number}</text>
    <text x="1004" y="76" fill="${headerMuted}" font-family="${fonts.sans}" font-size="18" font-weight="700" text-anchor="end">${number}</text>
  `);

  if (!isCover && !dark) {
    parts.push(`<line x1="76" y1="422" x2="1004" y2="422" stroke="${colors.brass}" stroke-width="3"/>`);
  }

  parts.push(`
    <text x="76" y="${y}" fill="${eyebrowColor}" font-family="${fonts.sans}" font-size="22" font-weight="800" text-transform="uppercase">${esc(slide.eyebrow || post.title)}</text>
  `);
  y += 72;

  const headline = textBlock({
    text: slide.headline,
    x: 76,
    y,
    width: isCover || dark ? 910 : 875,
    size: isCover ? 76 : dark ? 68 : 58,
    lineHeight: isCover ? 78 : dark ? 70 : 62,
    fill: fg,
    family: fonts.serif,
    weight: 700,
  });
  parts.push(headline.svg);
  y += headline.height + (isCover ? 42 : 34);

  if (slide.subhead) {
    const sub = textBlock({
      text: slide.subhead,
      x: 78,
      y,
      width: 850,
      size: isCover ? 31 : 29,
      lineHeight: 43,
      fill: muted,
      family: fonts.sans,
      weight: 500,
    });
    parts.push(sub.svg);
    y += sub.height + 26;
  }

  if (slide.bullets?.length) {
    const bulletYStart = y + 4;
    slide.bullets.forEach((bullet, index) => {
      const by = bulletYStart + index * 116;
      parts.push(`<circle cx="91" cy="${by - 8}" r="11" fill="${colors.brass}"/>`);
      const bulletText = textBlock({
        text: bullet,
        x: 126,
        y: by,
        width: 800,
        size: dark ? 31 : 30,
        lineHeight: 40,
        fill: index === 0 ? fg : muted,
        family: fonts.sans,
        weight: index === 0 ? 750 : 560,
      });
      parts.push(bulletText.svg);
    });
  }

  if (slide.cta) {
    parts.push(pill({
      x: 76,
      y: 1166,
      text: slide.cta,
      fill: dark ? "rgba(247,241,232,0.13)" : colors.forest,
      stroke: dark ? "rgba(247,241,232,0.28)" : colors.forest,
      textColor: dark ? colors.ivory : colors.ivory,
    }));
  }

  parts.push(`
    <line x1="76" y1="1260" x2="1004" y2="1260" stroke="${dark ? "rgba(247,241,232,0.18)" : "rgba(34,23,15,0.14)"}" stroke-width="1"/>
    <text x="76" y="1306" fill="${dark ? "rgba(247,241,232,0.7)" : "rgba(34,23,15,0.58)"}" font-family="${fonts.sans}" font-size="19" font-weight="700">@${esc(batch.account)}</text>
    <text x="1004" y="1306" fill="${dark ? "rgba(247,241,232,0.7)" : "rgba(34,23,15,0.58)"}" font-family="${fonts.sans}" font-size="19" font-weight="700" text-anchor="end">${esc(batch.domain)}</text>
  `);

  return Buffer.from(`
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      ${parts.join("\n")}
    </svg>
  `);
}

function coverOverlaySvg() {
  return Buffer.from(`
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="${colors.forest}" stop-opacity="0.96"/>
          <stop offset="0.58" stop-color="${colors.forest}" stop-opacity="0.70"/>
          <stop offset="1" stop-color="${colors.ink}" stop-opacity="0.42"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#g)"/>
      <rect x="42" y="42" width="996" height="1266" rx="0" fill="none" stroke="rgba(247,241,232,0.22)" stroke-width="2"/>
    </svg>
  `);
}

function contentOverlaySvg() {
  return Buffer.from(`
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="top" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="${colors.forest}" stop-opacity="0.14"/>
          <stop offset="1" stop-color="${colors.ivory}" stop-opacity="0.92"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="${W}" height="430" fill="url(#top)"/>
      <rect x="0" y="394" width="${W}" height="70" fill="${colors.ivory}" opacity="0.96"/>
    </svg>
  `);
}

async function imageBuffer(imagePath, slideIndex) {
  const fullPath = path.join(root, imagePath);
  const height = slideIndex === 0 ? H : 430;
  return sharp(fullPath)
    .resize(W, height, { fit: "cover", position: "center" })
    .jpeg({ quality: 92 })
    .toBuffer();
}

async function renderSlide(post, slide, slideIndex) {
  const isCover = slideIndex === 0;
  const isSingle = post.type === "single";
  const variant = isCover || isSingle ? "dark" : "light";
  const base = sharp({
    create: {
      width: W,
      height: H,
      channels: 4,
      background: isCover || isSingle ? colors.forest : colors.ivory,
    },
  });

  const composites = [];
  if (isCover || isSingle) {
    composites.push({ input: await imageBuffer(post.image, slideIndex), left: 0, top: 0 });
    composites.push({ input: coverOverlaySvg(), left: 0, top: 0 });
  } else {
    composites.push({ input: await imageBuffer(post.image, slideIndex), left: 0, top: 0 });
    composites.push({ input: contentOverlaySvg(), left: 0, top: 0 });
  }

  composites.push({
    input: frameSvg({
      post,
      slide,
      slideIndex,
      total: post.slides.length,
      variant,
    }),
    left: 0,
    top: 0,
  });

  return base.composite(composites).png().toBuffer();
}

function postFolderName(index, id) {
  return `${String(index + 1).padStart(2, "0")}-${id.replace(/^\d+-/, "")}`;
}

async function renderAll() {
  await mkdir(outDir, { recursive: true });
  const manifest = {
    generatedAt: new Date().toISOString(),
    size: { width: W, height: H },
    account: batch.account,
    posts: [],
  };

  const captionSections = [];

  for (const [postIndex, post] of posts.entries()) {
    const folder = postFolderName(postIndex, post.id);
    const folderPath = path.join(outDir, folder);
    await mkdir(folderPath, { recursive: true });

    const files = [];
    for (const [slideIndex, slide] of post.slides.entries()) {
      const file = `${folder}-slide-${String(slideIndex + 1).padStart(2, "0")}.png`;
      const filePath = path.join(folderPath, file);
      const png = await renderSlide(post, slide, slideIndex);
      await writeFile(filePath, png);
      files.push(path.relative(__dirname, filePath));
    }

    await writeFile(
      path.join(folderPath, "caption.txt"),
      `${post.caption}\n\n${post.hashtags.join(" ")}\n`,
    );

    await writeFile(
      path.join(folderPath, "alt-text.txt"),
      post.slides
        .map((slide, index) => {
          const body = slide.bullets?.length
            ? ` Key points: ${slide.bullets.join("; ")}.`
            : slide.subhead
              ? ` ${slide.subhead}`
              : "";
          return `Slide ${index + 1}: ${slide.headline}.${body}`;
        })
        .join("\n"),
    );

    manifest.posts.push({
      id: post.id,
      title: post.title,
      type: post.type,
      articleUrl: post.articleUrl,
      publishNote: post.publishNote,
      files,
      captionFile: path.join("exports", folder, "caption.txt"),
      altTextFile: path.join("exports", folder, "alt-text.txt"),
    });

    captionSections.push(`## ${postIndex + 1}. ${post.title}

${post.publishNote}

${post.caption}

${post.hashtags.join(" ")}
`);
  }

  await writeFile(path.join(outDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  await writeFile(path.join(__dirname, "captions.md"), `# Soul Sanchari Instagram Launch Captions\n\n${captionSections.join("\n---\n\n")}`);

  console.log(`Rendered ${manifest.posts.length} posts to ${outDir}`);
}

renderAll().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
