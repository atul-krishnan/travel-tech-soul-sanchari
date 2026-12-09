/**
 * AI search crawlers and user-triggered fetchers, named so it is plain they are welcome.
 * They fetch pages to cite them in answers; Googlebot already covers AI Overviews and AI Mode.
 * Training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended) are left
 * to the default rules until the editor decides on them.
 */
export const aiSearchBots = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
] as const;

/** A crawler that matches a named group ignores the `*` group, so each group repeats the same rules. */
export function robotsTxt(sitemap: string) {
  const rules = ["Allow: /", "Disallow: /api/"];
  return [
    "User-agent: *",
    ...rules,
    "",
    "# AI search and answer engines: welcome to read and cite this site.",
    ...aiSearchBots.map((bot) => "User-agent: " + bot),
    ...rules,
    "",
    "Sitemap: " + sitemap,
    "",
  ].join("\n");
}
