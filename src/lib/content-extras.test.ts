import { describe, it, expect } from "vitest";
import {
  articles,
  destinations,
  getRelatedArticles,
  searchContent,
  socialProfileUrls,
  socials,
} from "./content";

describe("searchContent", () => {
  it("returns an empty array for an empty or whitespace query", () => {
    expect(searchContent("")).toEqual([]);
    expect(searchContent("   ")).toEqual([]);
  });

  it("returns an empty array when nothing matches", () => {
    expect(searchContent("zzqxwv")).toEqual([]);
  });

  it("finds an article by a word in its title", () => {
    const results = searchContent("Spiti");
    const hrefs = results.map((r) => r.href);
    expect(hrefs).toContain("/blog/spiti-valley-road-trip-guide");
  });

  it("finds a destination hub by name", () => {
    const results = searchContent("Thailand");
    const destinationResult = results.find((r) => r.type === "destination");
    expect(destinationResult?.href).toBe("/destinations/thailand");
  });

  it("requires every term in the query to match", () => {
    // "ladakh" matches, "zzqxwv" matches nothing → combined yields nothing.
    expect(searchContent("ladakh zzqxwv")).toEqual([]);
  });

  it("ranks a title match above a body-only match", () => {
    const results = searchContent("Vietnam");
    // The Vietnam article and destination (title matches) should rank ahead of
    // any article that only mentions Vietnam in passing.
    expect(results[0].title.toLowerCase()).toContain("vietnam");
  });

  it("tags each result with a valid type", () => {
    const results = searchContent("travel");
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r) =>
      expect(["article", "destination", "category"]).toContain(r.type)
    );
  });

  it("is case-insensitive", () => {
    expect(searchContent("KERALA").length).toBe(searchContent("kerala").length);
  });
});

describe("getRelatedArticles", () => {
  it("returns an empty array for an unknown slug", () => {
    expect(getRelatedArticles("no-such-article")).toEqual([]);
  });

  it("never includes the source article itself", () => {
    const slug = articles[0].slug;
    const related = getRelatedArticles(slug);
    expect(related.every((a) => a.slug !== slug)).toBe(true);
  });

  it("respects the limit", () => {
    expect(getRelatedArticles(articles[0].slug, 2).length).toBeLessThanOrEqual(2);
  });

  it("returns articles that share a tag, category, or destination", () => {
    const source = articles.find((a) => a.slug === "spiti-valley-road-trip-guide")!;
    const related = getRelatedArticles(source.slug);
    related.forEach((a) => {
      const sharesTag = a.tags.some((t) => source.tags.includes(t));
      const sharesCategory = a.category === source.category;
      const sharesDestination =
        Boolean(source.destination) && a.destination === source.destination;
      expect(sharesTag || sharesCategory || sharesDestination).toBe(true);
    });
  });
});

describe("FAQ data integrity", () => {
  it("every article FAQ has a non-empty question and answer", () => {
    articles.forEach((article) => {
      article.faqs?.forEach((faq) => {
        expect(faq.question.trim()).not.toBe("");
        expect(faq.answer.trim()).not.toBe("");
      });
    });
  });

  it("the new draft articles include FAQs", () => {
    const withFaqs = [
      "spiti-valley-road-trip-guide",
      "ladakh-road-trip-first-timers",
      "thailand-first-trip-indian-travellers",
      "vietnam-guide-indian-travellers",
      "rajasthan-stepwells-baori-guide",
      "first-international-trip-planning-india",
    ];
    withFaqs.forEach((slug) => {
      const article = articles.find((a) => a.slug === slug);
      expect(article?.faqs?.length).toBeGreaterThan(0);
    });
  });
});

describe("destination planning fields", () => {
  it("every itinerary step has a non-empty day and detail", () => {
    destinations.forEach((destination) => {
      destination.itinerary?.forEach((step) => {
        expect(step.day.trim()).not.toBe("");
        expect(step.detail.trim()).not.toBe("");
      });
    });
  });
});

describe("socials", () => {
  it("exposes at least one social profile", () => {
    expect(socials.length).toBeGreaterThan(0);
  });

  it("every social has a platform, label, handle, and url", () => {
    socials.forEach((social) => {
      expect(social.platform.trim()).not.toBe("");
      expect(social.label.trim()).not.toBe("");
      expect(social.handle.trim()).not.toBe("");
      expect(social.url.trim()).not.toBe("");
    });
  });

  it("only includes real https URLs in the sameAs profile list", () => {
    socialProfileUrls.forEach((url) => expect(url.startsWith("https://")).toBe(true));
  });
});
