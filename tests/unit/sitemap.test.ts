import { describe, expect, it } from "vitest";
import { sitemapData } from "@/lib/sitemap.mjs";

const { lastmod } = sitemapData(process.cwd());
const isoDate = /^\d{4}-\d{2}-\d{2}/;

describe("sitemap lastmod", () => {
  it("uses a story's updated date, then its published date", () => {
    expect(lastmod("/blog/mahabaleshwar-in-monsoon")).toBe("2026-07-08");
    expect(lastmod("/blog/dev-deepawali-varanasi-guide")).toBe("2026-10-25");
  });

  it("dates a destination hub by its newest story", () => {
    expect(lastmod("/destinations/varanasi")).toBe("2026-10-25");
  });

  it("dates a prompt page by its updated date", () => {
    expect(lastmod("/prompts/woven-atlas")).toBe("2026-11-10");
    expect(lastmod("/prompts")).toBe("2026-11-10");
  });

  it("gives every other page a date", () => {
    for (const path of ["/", "/stories", "/about", "/terms", "/resources/monsoon-packing-checklist", "/prompts/woven-atlas"]) {
      expect(lastmod(path), path).toMatch(isoDate);
    }
  });
});
