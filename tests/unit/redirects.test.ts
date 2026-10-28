import { describe, expect, it } from "vitest";
import { readdirSync } from "node:fs";
import { legacyRedirects } from "@/lib/redirects.mjs";

describe("legacy redirects", () => {
  it("are all permanent", () => {
    for (const [from, r] of Object.entries(legacyRedirects)) expect(r.status, from).toBe(301);
  });

  it("cover every retired route of the previous site", () => {
    for (const path of ["/india", "/international", "/culture-history", "/road-trips", "/videos", "/travel-guides", "/search", "/start-here", "/airplane-mode", "/sitemap.xml"]) {
      expect(legacyRedirects, path).toHaveProperty([path]);
    }
  });

  it("send the bare /blog path to the Stories index", () => {
    expect(legacyRedirects["/blog"]).toEqual({ status: 301, destination: "/stories" });
  });

  it("keep every old /blog/:slug as a real page", () => {
    const legacySlugs = [
      "mahabaleshwar-in-monsoon", "maharashtra-road-trips-for-weekends", "indian-forts-cultural-travel-guide",
      "indian-cultural-travel-without-tokenism", "first-international-trips-for-indian-travellers",
      "motorcycle-monsoon-travel-checklist", "video-western-ghats-monsoon-ride",
      "video-kannur-theyyam-night", "video-ladakh-first-days-acclimatisation", "video-first-international-thailand-confidence",
      "video-goa-beyond-beaches-heritage-day", "video-story-template-road-trip", "theyyam-ritual-art-north-kerala",
      "kerala-temples-slow-travel-guide", "treks-around-manali-beginner-guide", "northeast-india-first-trip-guide",
      "spiti-valley-road-trip-guide", "ladakh-road-trip-first-timers", "thailand-first-trip-indian-travellers",
      "vietnam-guide-indian-travellers", "rajasthan-stepwells-baori-guide", "first-international-trip-planning-india",
      "sri-lanka-guide-indian-travellers", "singapore-first-trip-indian-travellers", "dubai-first-trip-indian-travellers",
      "bali-guide-indian-travellers", "uttarakhand-valley-of-flowers-road-trip", "coorg-weekend-road-trip-guide",
      "goa-beyond-the-beaches-cultural-guide", "goa-coastal-road-trip-guide", "meghalaya-root-bridges-waterfalls-guide",
      "shillong-khasi-hills-first-timer-guide", "nepal-guide-indian-travellers", "kathmandu-valley-3-days-guide",
      "kashmir-summer-guide-dal-lake-gulmarg", "kashmir-valley-drive-srinagar-pahalgam",
    ];
    const files = new Set(readdirSync("src/content/stories").map((f) => f.replace(/\.mdx$/, "")));
    for (const slug of legacySlugs) expect(files.has(slug), slug).toBe(true);
  });

  it("301 renamed stories to a story that exists", () => {
    const files = new Set(readdirSync("src/content/stories").map((f) => f.replace(/\.mdx$/, "")));
    expect(legacyRedirects["/blog/travel-guide-template-indian-destinations"]).toEqual({ status: 301, destination: "/blog/how-to-research-an-indian-destination" });
    for (const [from, r] of Object.entries(legacyRedirects).filter(([from]) => from.startsWith("/blog/"))) {
      expect(files.has(from.slice(6)), `${from} should no longer be a page`).toBe(false);
      expect(files.has(r.destination.slice(6)), r.destination).toBe(true);
    }
  });

  it("keep every old destination and resource page", () => {
    const dest = readdirSync("src/content/destinations").map((f) => f.replace(/\.md$/, ""));
    expect(dest).toHaveLength(22); // the 21 from the previous site, plus Varanasi
    const res = new Set(readdirSync("src/content/resources").map((f) => f.replace(/\.md$/, "")));
    for (const slug of ["monsoon-packing-checklist", "first-international-trip-document-checklist", "weekend-road-trip-budget-sheet", "fort-visit-etiquette-guide", "kerala-temple-etiquette-guide", "northeast-permits-and-ilp-guide"]) {
      expect(res.has(slug), slug).toBe(true);
    }
  });
});
