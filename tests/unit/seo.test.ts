import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { authorLd, datasetLd, organizationLd, personId, personLd, touristDestinationLd, websiteLd } from "@/lib/schema";

const base = "https://www.soulsanchari.com";

describe("host canonicalisation", () => {
  const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));

  it("301s the apex host to www, keeping path", () => {
    const rule = vercel.redirects.find((r: { has?: { value: string }[] }) => r.has?.some((h) => h.value === "soulsanchari.com"));
    expect(rule).toMatchObject({ source: "/(.*)", destination: "https://www.soulsanchari.com/$1", permanent: true });
    expect(rule.has).toEqual([{ type: "host", value: "soulsanchari.com" }]);
  });
});

describe("content security policy", () => {
  const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));
  const csp: string = vercel.headers[0].headers.find((h: { key: string }) => h.key === "Content-Security-Policy").value;
  const directive = (name: string) => csp.split(";").map((d) => d.trim()).find((d) => d.startsWith(`${name} `)) ?? "";

  it("allows the YouTube facade and player, and nothing else in frames", () => {
    expect(directive("frame-src")).toBe("frame-src https://www.youtube-nocookie.com");
    expect(directive("img-src")).toContain("https://i.ytimg.com");
  });

  it("still lets GA4 load and report", () => {
    expect(directive("script-src")).toContain("https://www.googletagmanager.com");
    expect(directive("connect-src")).toContain("https://*.google-analytics.com");
  });
});

describe("JSON-LD builders", () => {
  it("organization names the legal entity, founder and social profiles", () => {
    const o = organizationLd(base);
    expect(o).toMatchObject({ "@type": "Organization", legalName: "Nirveya Ventures LLP", founder: { name: "Atul Krishnan" } });
    expect(o.sameAs).toEqual(["https://instagram.com/soul.sanchari", "https://youtube.com/@thetravelcodebyatul"]);
    expect(websiteLd(base).publisher["@id"]).toBe(o["@id"]);
  });

  it("organization logo is a square image of at least 112px", () => {
    expect(organizationLd(base).logo).toEqual({ "@type": "ImageObject", url: `${base}/logo-512.png`, width: 512, height: 512 });
  });

  it("the editor is one Person entity that articles and the organization point at", () => {
    const p = personLd(base);
    expect(p).toMatchObject({ "@type": "Person", "@id": `${base}/about#atul-krishnan`, name: "Atul Krishnan", worksFor: { "@id": `${base}/#organization` } });
    expect(authorLd("Atul Krishnan", base)).toMatchObject({ "@id": personId(base) });
    expect(organizationLd(base).founder["@id"]).toBe(personId(base));
  });

  it("desk bylines credit the publication, not a made-up person", () => {
    expect(authorLd("Soul Sanchari desk", base)).toMatchObject({ "@type": "Organization", "@id": `${base}/#organization` });
    expect(authorLd("A Contributor", base)).toEqual({ "@type": "Person", name: "A Contributor" });
  });

  it("dataset carries coverage, variables and the source it is based on", () => {
    const ld = datasetLd(
      { name: "N", description: "D", url: "/blog/x", author: "A", keywords: [], sources: [{ title: "S", url: "https://e.org/s.pdf" }], temporalCoverage: "2019/2024", spatialCoverage: "Kerala, India", variables: ["v"] },
      base,
    );
    expect(ld).toMatchObject({
      "@type": "Dataset",
      url: `${base}/blog/x`,
      temporalCoverage: "2019/2024",
      spatialCoverage: { name: "Kerala, India" },
      variableMeasured: ["v"],
      isBasedOn: [{ url: "https://e.org/s.pdf" }],
    });
    expect(ld).not.toHaveProperty("keywords");
  });

  it("tourist destination uses absolute URLs", () => {
    const ld = touristDestinationLd({ name: "Goa", description: "d", url: "/destinations/goa", image: "/_astro/goa.jpg" }, base);
    expect(ld).toMatchObject({ "@type": "TouristDestination", url: `${base}/destinations/goa`, image: `${base}/_astro/goa.jpg` });
  });
});

describe("story SEO fields", () => {
  const field = (slug: string, key: string) =>
    readFileSync(`src/content/stories/${slug}.mdx`, "utf8").match(new RegExp(`^${key}: "(.*)"$`, "m"))?.[1];

  it("flagship stories have a search-intent title and description", () => {
    for (const slug of ["kerala-visitors-few-go-north", "theyyam-every-day-parassinikkadavu-muthappan", "how-to-watch-a-theyyam-with-respect"]) {
      expect(field(slug, "seoTitle"), slug).toBeTruthy();
      expect(field(slug, "seoDescription"), slug).toBeTruthy();
    }
  });

  it("no two stories share a meta description", () => {
    const seen = new Map<string, string>();
    for (const f of readdirSync("src/content/stories")) {
      const slug = f.replace(/\.mdx$/, "");
      const d = field(slug, "seoDescription") ?? field(slug, "dek");
      if (!d) continue;
      expect(seen.get(d), `${slug} duplicates ${seen.get(d)}`).toBeUndefined();
      seen.set(d, slug);
    }
  });
});
