// Sitemap helpers for astro.config.mjs, which runs before content collections
// exist, so this reads the few frontmatter fields it needs straight from disk.
// Checked by tests/unit/sitemap.test.ts.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * @typedef {{ slug: string, published?: string, updated?: string, destinations: string[], related: string[], section?: string, noindex: boolean }} Entry
 */

/** @param {string} text @param {string} key */
const field = (text, key) => text.match(new RegExp(`^${key}:\\s*"?([^"\\n]*)"?\\s*$`, "m"))?.[1]?.trim();
/** @param {string} text @param {string} key @returns {string[]} */
const list = (text, key) =>
  (field(text, key) ?? "")
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

/** @param {string} dir @returns {Entry[]} */
function readEntries(dir) {
  return readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const text = readFileSync(join(dir, f), "utf8").split(/^---$/m)[1] ?? "";
      return {
        slug: f.replace(/\.mdx?$/, ""),
        published: field(text, "published"),
        updated: field(text, "updated"),
        destinations: list(text, "destinations"),
        related: list(text, "relatedStories"),
        section: field(text, "section"),
        noindex: field(text, "noindex") === "true",
      };
    });
}

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
/** "2026-12" → "2027-01" @param {string} m */
const nextMonth = (m) => {
  const [y, n] = m.split("-").map(Number);
  return n === 12 ? `${y + 1}-01` : `${y}-${String(n + 1).padStart(2, "0")}`;
};
/** Same URL as monthPath() in src/lib/theyyam-hubs.ts. @param {string} m */
export const monthPagePath = (m) => `/theyyam-calendar/${m.slice(0, 4)}/${MONTHS[Number(m.slice(5, 7)) - 1]}`;

/** @param {(string | undefined)[]} dates */
const newest = (dates) => dates.filter(Boolean).sort().at(-1);

/** Git date of the last commit touching a file, or undefined (shallow clones, no git). @param {string} file */
function gitDate(file) {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { encoding: "utf8" }).trim() || undefined;
  } catch {
    return undefined;
  }
}

/**
 * Builds the lastmod lookup and the list of URLs kept out of the sitemap.
 * @param {string} root project root
 */
export function sitemapData(root) {
  const content = join(root, "src/content");
  const storyEntries = readEntries(join(content, "stories"));
  const stories = storyEntries.filter((s) => !s.noindex);
  const hidden = storyEntries.filter((s) => s.noindex).map((s) => `/blog/${s.slug}`);
  const calendar = join(content, "theyyam");
  /** @type {Map<string, number>} listings per month, to keep thin month pages (noindex under 3) out */
  const perMonth = new Map();
  for (const file of readdirSync(calendar).filter((name) => name.endsWith(".json"))) {
    const festival = JSON.parse(readFileSync(join(calendar, file), "utf8"));
    if (!festival.approval && (festival.archive || !festival.publishLead)) hidden.push(`/theyyam-calendar/${file.slice(0, -5)}`);
    if (!festival.approval && !festival.publishLead) continue;
    for (let m = festival.start.slice(0, 7); m <= festival.end.slice(0, 7); m = nextMonth(m)) perMonth.set(m, (perMonth.get(m) ?? 0) + 1);
  }
  for (const [m, count] of perMonth) if (count < 3) hidden.push(monthPagePath(m));
  const resources = readEntries(join(content, "resources"));
  const destinations = readEntries(join(content, "destinations"));
  const prompts = readEntries(join(content, "prompts"));

  /** @param {Entry} s */
  const storyDate = (s) => s.updated ?? s.published;
  /** @type {Map<string, string>} */
  const dates = new Map();
  for (const s of stories) {
    const d = storyDate(s);
    if (d) dates.set(`/blog/${s.slug}`, d);
  }
  for (const d of destinations) {
    const latest = newest(stories.filter((s) => s.destinations.includes(d.slug)).map(storyDate));
    if (latest) dates.set(`/destinations/${d.slug}`, latest);
  }
  for (const r of resources) {
    const latest = r.updated ?? newest(stories.filter((s) => r.related.includes(s.slug)).map(storyDate));
    if (latest) dates.set(`/resources/${r.slug}`, latest);
  }
  for (const p of prompts) {
    const latest = p.updated ?? newest(stories.filter((s) => p.related.includes(s.slug)).map(storyDate));
    if (latest) dates.set(`/prompts/${p.slug}`, latest);
  }
  const latestPrompt = newest(prompts.map((p) => p.updated));
  if (latestPrompt) dates.set("/prompts", latestPrompt);
  const latestStory = newest(stories.map(storyDate));
  for (const path of ["/", "/stories", "/destinations"]) if (latestStory) dates.set(path, latestStory);
  const latestInner = newest(stories.filter((s) => s.section === "inner-journeys").map(storyDate));
  if (latestInner) dates.set("/inner-journeys", latestInner);
  const latestResource = newest(resources.map((r) => r.updated));
  if (latestResource) dates.set("/resources", latestResource);

  const buildDate = new Date().toISOString().slice(0, 10);
  /** lastmod for a path: content dates first, then the page source's git date, then today. @param {string} path */
  const lastmod = (path) => {
    const known = dates.get(path);
    if (known) return known;
    return gitDate(join(root, "src/pages", `${path.slice(1) || "index"}.astro`)) ?? buildDate;
  };
  return { lastmod, hidden };
}
