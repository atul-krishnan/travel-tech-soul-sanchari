// Permanent (301) redirects for URLs from the previous Next.js site.
// Story URLs (/blog/:slug), destinations and resources keep their paths, so
// only retired section pages, out-of-scope pages and renamed stories are listed here.
// Imported by astro.config.mjs and checked by tests/redirects.test.ts.

/** Old section page -> new section filter value on /stories */
export const legacySections = {
  "/india": "india",
  "/international": "international",
  "/culture-history": "culture",
  "/road-trips": "road-trips",
  "/videos": "videos",
};

/** Old /categories/:slug aliases (already redirected by the old site) @type {Record<string, string | null>} */
const legacyCategorySlugs = {
  "india-travel": "india",
  "international-travel": "international",
  "culture-history": "culture",
  "road-trips": "road-trips",
  videos: "videos",
  "travel-guides": null,
};

/** @param {string} destination @returns {{ status: 301, destination: string }} */
const permanent = (destination) => ({ status: 301, destination });
/** @param {string | null} section */
const stories = (section) => (section ? `/stories?section=${section}` : "/stories");

/** @type {Record<string, { status: 301, destination: string }>} */
export const legacyRedirects = {
  ...Object.fromEntries(
    Object.entries(legacySections).map(([from, section]) => [from, permanent(stories(section))]),
  ),
  ...Object.fromEntries(
    Object.entries(legacyCategorySlugs).map(([slug, section]) => [
      `/categories/${slug}`,
      permanent(stories(section)),
    ]),
  ),
  // The Travel guides section was folded into the six new sections.
  "/travel-guides": permanent("/stories"),
  // Search now lives on the Stories page.
  "/search": permanent("/stories"),
  // Retired: "Start here" is not part of the new navigation.
  "/start-here": permanent("/stories"),
  // Stories live at /blog/:slug, but the index is /stories.
  "/blog": permanent("/stories"),
  // Renamed: the old slug described the page as a template.
  "/blog/travel-guide-template-indian-destinations": permanent("/blog/how-to-research-an-indian-destination"),
  // The sitemap moved to Astro's index file.
  "/sitemap.xml": permanent("/sitemap-index.xml"),
  // Retired: out of scope for an editorial-only publication.
  "/airplane-mode": permanent("/"),
  "/theyyam/calendar": permanent("/theyyam-calendar"),
};
