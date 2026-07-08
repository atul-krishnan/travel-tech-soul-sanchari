import { describe, it, expect } from "vitest";
import sitemap from "./sitemap";
import { articles, categories, destinations, resourceGuides, site } from "@/lib/content";

describe("sitemap", () => {
  const entries = sitemap();

  it("returns an array of entries", () => {
    expect(Array.isArray(entries)).toBe(true);
    expect(entries.length).toBeGreaterThan(0);
  });

  it("includes the homepage with priority 1", () => {
    const home = entries.find((e) => e.url === site.domain);
    expect(home).toBeDefined();
    expect(home?.priority).toBe(1);
  });

  it("includes an entry for every article", () => {
    for (const article of articles) {
      const entry = entries.find(
        (e) => e.url === `${site.domain}/blog/${article.slug}`
      );
      expect(entry).toBeDefined();
      expect(entry?.priority).toBe(0.7);
    }
  });

  it("includes an entry for every destination", () => {
    for (const dest of destinations) {
      const entry = entries.find(
        (e) => e.url === `${site.domain}/destinations/${dest.slug}`
      );
      expect(entry).toBeDefined();
    }
  });

  it("includes an entry for every category", () => {
    for (const category of categories) {
      const entry = entries.find(
        (e) => e.url === `${site.domain}${category.href}`
      );
      expect(entry).toBeDefined();
    }
  });

  it("includes an entry for every resource guide", () => {
    for (const resource of resourceGuides) {
      const entry = entries.find(
        (e) => e.url === `${site.domain}/resources/${resource.slug}`
      );
      expect(entry).toBeDefined();
      expect(entry?.priority).toBe(0.7);
    }
  });

  it("all URLs start with the site domain", () => {
    const domainPrefix = new RegExp(`^${site.domain}`);
    entries.forEach((e) => expect(e.url).toMatch(domainPrefix));
  });

  it("excludes noindexed utility pages", () => {
    expect(entries.find((e) => e.url === `${site.domain}/saved`)).toBeUndefined();
    expect(entries.find((e) => e.url === `${site.domain}/search`)).toBeUndefined();
  });

  it("total entry count matches static + articles + destinations + resources + categories", () => {
    const staticCount = 8;
    const expected =
      staticCount +
      articles.length +
      destinations.length +
      resourceGuides.length +
      categories.length;
    expect(entries.length).toBe(expected);
  });

  it("all article entries use changeFrequency: monthly", () => {
    for (const article of articles) {
      const entry = entries.find(
        (e) => e.url === `${site.domain}/blog/${article.slug}`
      );
      expect(entry?.changeFrequency).toBe("monthly");
    }
  });

  it("all static route entries use changeFrequency: weekly", () => {
    const aboutEntry = entries.find((e) => e.url === `${site.domain}/about`);
    expect(aboutEntry?.changeFrequency).toBe("weekly");
  });
});
