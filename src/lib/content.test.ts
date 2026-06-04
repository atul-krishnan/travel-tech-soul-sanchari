import { describe, it, expect } from "vitest";
import {
  articles,
  categories,
  destinations,
  getArticlesByCategory,
  getArticlesByDestination,
  getCategory,
  getDestination,
  type CategorySlug,
} from "./content";

describe("getCategory", () => {
  it("returns the matching category for a valid slug", () => {
    const result = getCategory("india-travel");
    expect(result).toBeDefined();
    expect(result?.slug).toBe("india-travel");
    expect(result?.title).toBe("India Travel");
  });

  it("returns undefined for an unknown slug", () => {
    // @ts-expect-error intentional invalid input to test runtime behaviour
    expect(getCategory("does-not-exist")).toBeUndefined();
  });

  it("returns the correct category for every valid slug", () => {
    const validSlugs: CategorySlug[] = [
      "india-travel",
      "international-travel",
      "culture-history",
      "road-trips",
      "travel-guides",
      "videos",
    ];
    for (const slug of validSlugs) {
      const result = getCategory(slug);
      expect(result?.slug).toBe(slug);
    }
  });
});

describe("getArticlesByCategory", () => {
  it("returns only articles belonging to the given category", () => {
    const result = getArticlesByCategory("india-travel");
    expect(result.length).toBeGreaterThan(0);
    result.forEach((a) => expect(a.category).toBe("india-travel"));
  });

  it("returns an empty array for a slug with no matching articles", () => {
    // @ts-expect-error intentional invalid input
    expect(getArticlesByCategory("nonexistent")).toEqual([]);
  });

  it("partitions all articles across categories with no duplicates or omissions", () => {
    const allCategorised = categories.flatMap((c) => getArticlesByCategory(c.slug));
    expect(allCategorised.length).toBe(articles.length);
  });
});

describe("getDestination", () => {
  it("returns the matching destination for a valid slug", () => {
    const result = getDestination("mahabaleshwar");
    expect(result).toBeDefined();
    expect(result?.slug).toBe("mahabaleshwar");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getDestination("nowhere")).toBeUndefined();
  });

  it("resolves every known destination slug", () => {
    for (const dest of destinations) {
      expect(getDestination(dest.slug)?.slug).toBe(dest.slug);
    }
  });
});

describe("getArticlesByDestination", () => {
  it("returns only articles assigned to the given destination", () => {
    const result = getArticlesByDestination("mahabaleshwar");
    expect(result.length).toBeGreaterThan(0);
    result.forEach((a) => expect(a.destination).toBe("mahabaleshwar"));
  });

  it("returns an empty array for a destination with no articles", () => {
    expect(getArticlesByDestination("unknown-destination")).toEqual([]);
  });

  it("returns only articles for the specified destination (spot-check: kerala)", () => {
    const result = getArticlesByDestination("kerala");
    result.forEach((a) => expect(a.destination).toBe("kerala"));
  });
});

describe("data integrity", () => {
  it("all article slugs are unique", () => {
    const slugs = articles.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(articles.length);
  });

  it("all destination slugs are unique", () => {
    const slugs = destinations.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(destinations.length);
  });

  it("all category slugs are unique", () => {
    const slugs = categories.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(categories.length);
  });

  it("every article category references a known category slug", () => {
    const validSlugs = new Set(categories.map((c) => c.slug));
    articles.forEach((a) => expect(validSlugs.has(a.category)).toBe(true));
  });

  it("every article destination (when set) references a known destination slug", () => {
    const validSlugs = new Set(destinations.map((d) => d.slug));
    articles.forEach((a) => {
      if (a.destination !== undefined) {
        expect(validSlugs.has(a.destination)).toBe(true);
      }
    });
  });

  it("every article has non-empty title, slug, and dek", () => {
    articles.forEach((a) => {
      expect(a.title.trim()).not.toBe("");
      expect(a.slug.trim()).not.toBe("");
      expect(a.dek.trim()).not.toBe("");
    });
  });

  it("every article slug contains only URL-safe characters", () => {
    articles.forEach((a) => expect(a.slug).toMatch(/^[a-z0-9-]+$/));
  });

  it("every article has at least one section", () => {
    articles.forEach((a) => expect(a.sections.length).toBeGreaterThan(0));
  });

  it("every category has non-empty title, navTitle, and href", () => {
    categories.forEach((c) => {
      expect(c.title.trim()).not.toBe("");
      expect(c.navTitle.trim()).not.toBe("");
      expect(c.href.trim()).not.toBe("");
    });
  });

  it("every destination has non-empty title, slug, and description", () => {
    destinations.forEach((d) => {
      expect(d.title.trim()).not.toBe("");
      expect(d.slug.trim()).not.toBe("");
      expect(d.description.trim()).not.toBe("");
    });
  });

  it("every destination has at least one highlight", () => {
    destinations.forEach((d) => expect(d.highlights.length).toBeGreaterThan(0));
  });
});
