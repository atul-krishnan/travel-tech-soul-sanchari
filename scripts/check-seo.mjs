#!/usr/bin/env node
// Fails the build when a page's search snippet would be cut off or too thin:
//   1. <title> longer than 60 characters (search results truncate it),
//   2. meta description shorter than 70 or longer than 160 characters.
// Pages marked noindex are skipped: they never appear in search.
// Also fails when a sitemap URL is noindex or canonicalises elsewhere, which
// Search Console reports as "Excluded by noindex tag" or "Alternative page with proper canonical tag".
// Runs after `astro build`; see package.json.
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

export const LIMITS = { titleMax: 60, descriptionMin: 70, descriptionMax: 160 };

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

/** Problems with one built page's title and description, as readable strings. */
export function checkPage(html) {
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) return [];
  const problems = [];
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  if (!title) problems.push("missing <title>");
  else if (title.length > LIMITS.titleMax) problems.push(`title is ${title.length} chars (max ${LIMITS.titleMax}): ${title}`);
  if (!description) problems.push("missing meta description");
  else if (description.length < LIMITS.descriptionMin || description.length > LIMITS.descriptionMax)
    problems.push(`description is ${description.length} chars (want ${LIMITS.descriptionMin}–${LIMITS.descriptionMax}): ${description}`);
  return problems;
}

async function* walkFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walkFiles(p);
    else yield p;
  }
}

/**
 * Paths of pages rendered on request (`export const prerender = false`), such as
 * /theyyam-calendar/today. They have no built HTML, so the sitemap check can't read them.
 */
export async function serverRenderedPaths(pagesDir = join(root, "src/pages")) {
  const paths = new Set();
  for await (const file of walkFiles(pagesDir)) {
    if (!file.endsWith(".astro") || file.includes("[")) continue;
    if (!/export const prerender = false/.test(await readFile(file, "utf8"))) continue;
    paths.add(relative(pagesDir, file).replace(/\.astro$/, "").replace(/(^|\/)index$/, ""));
  }
  return paths;
}

/** Sitemap URLs whose page is noindex, missing, or has a different canonical URL. */
export async function checkSitemap(outDir, serverPaths = new Set()) {
  const problems = [];
  for (const name of await readdir(outDir)) {
    if (!/^sitemap-\d+\.xml$/.test(name)) continue;
    const xml = await readFile(join(outDir, name), "utf8");
    for (const [, url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const path = new URL(url).pathname.replace(/^\/|\/$/g, "");
      if (serverPaths.has(path)) continue;
      const html = await readFile(join(outDir, path, "index.html"), "utf8")
        .catch(() => readFile(join(outDir, (path || "index") + ".html"), "utf8"))
        .catch(() => null);
      if (html === null) problems.push(`  sitemap ${url}: no built page`);
      else if (/<meta name="robots" content="[^"]*noindex/i.test(html)) problems.push(`  sitemap ${url}: page is noindex`);
      else {
        const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
        if (canonical !== url) problems.push(`  sitemap ${url}: canonical is ${canonical ?? "missing"}`);
      }
    }
  }
  return problems;
}

async function main() {
  const candidates = [join(root, ".vercel/output/static"), join(root, "dist/client"), join(root, "dist")];
  let outDir = null;
  for (const dir of candidates) if (await stat(dir).catch(() => null)) { outDir = dir; break; }

  let scanned = 0;
  const failures = [];
  if (outDir) {
    for await (const file of walkFiles(outDir)) {
      if (!file.endsWith(".html")) continue;
      const html = await readFile(file, "utf8");
      // Skip verification stubs and other files that are not site pages.
      if (!html.includes("<title>")) continue;
      scanned++;
      const page = "/" + relative(outDir, file).replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
      for (const problem of checkPage(html)) failures.push(`  ${page}: ${problem}`);
    }
  }
  if (outDir) failures.push(...(await checkSitemap(outDir, await serverRenderedPaths())));
  if (scanned === 0) {
    console.error("check-seo: no built HTML found. Run `astro build` first.");
    process.exit(1);
  }
  if (failures.length === 0) {
    console.log(`check-seo: ${scanned} pages have titles and descriptions within limits.`);
    return;
  }
  console.error(`\ncheck-seo: ${failures.length} problem(s):\n${failures.join("\n")}`);
  console.error("\nSet seoTitle / seoDescription in the page's frontmatter to fix these.");
  process.exit(1);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main();
}
