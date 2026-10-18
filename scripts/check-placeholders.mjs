#!/usr/bin/env node
// Fails the production build when unresolved content reaches the output:
//   1. any `TODO(content)` marker in built HTML (the <Todo> component emits these
//      as HTML comments, so they are invisible but still caught),
//   2. any bracketed placeholder such as "[Date]" or "[Caption: ...]" in
//      visible page text,
//   3. any `todo` field left in a src/data/*.json file (data still to be
//      replaced or confirmed before launch).
//
// Mode:
//   strict (default)  exit 1 when anything is found
//   warn              print the report, exit 0 (Vercel preview builds, CI preview)
// Set PLACEHOLDER_CHECK=warn|strict to force a mode. On Vercel, preview and
// development deployments default to warn; production is always strict.
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

export function findPlaceholders(html) {
  const hits = [];
  for (const m of html.matchAll(/TODO\(content\)[^\n<>]{0,160}/g)) {
    hits.push(m[0].replace(/\s*-+$/, "").trim());
  }
  const text = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|template|svg)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ");
  // A placeholder is a bracketed phrase that starts with a letter, e.g.
  // [Date], [Caption: ...], [add photo], [privacy contact email].
  for (const m of text.matchAll(/\[[A-Za-z][^\]]{2,240}\]/g)) {
    hits.push(m[0]);
  }
  return hits;
}

export function findDataTodos(json, file) {
  const hits = [];
  const walk = (node, path) => {
    if (node && typeof node === "object") {
      for (const [k, v] of Object.entries(node)) {
        if (k === "todo" && v) hits.push(`${file}${path}.todo: ${String(v)}`);
        walk(v, `${path}.${k}`);
      }
    }
  };
  walk(json, "");
  return hits;
}

async function* walkFiles(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walkFiles(p);
    else yield p;
  }
}

async function main() {
  const vercelEnv = process.env.VERCEL_ENV;
  const mode =
    process.env.PLACEHOLDER_CHECK ??
    (vercelEnv && vercelEnv !== "production" ? "warn" : "strict");

  // The Vercel adapter writes static pages to .vercel/output/static; a plain
  // static build writes to dist.
  const candidates = [join(root, ".vercel/output/static"), join(root, "dist/client"), join(root, "dist")];
  let outDir = null;
  for (const dir of candidates) if (await stat(dir).catch(() => null)) { outDir = dir; break; }

  /** placeholder text -> pages it appears on */
  const report = new Map();
  const add = (hit, where) => report.set(hit, [...(report.get(hit) ?? []), where]);
  let scanned = 0;
  if (outDir) {
    for await (const file of walkFiles(outDir)) {
      if (!file.endsWith(".html")) continue;
      scanned++;
      const page = "/" + relative(outDir, file).replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
      for (const hit of new Set(findPlaceholders(await readFile(file, "utf8")))) add(hit, page);
    }
  }
  for await (const file of walkFiles(join(root, "src/data"))) {
    if (!file.endsWith(".json")) continue;
    for (const hit of findDataTodos(JSON.parse(await readFile(file, "utf8")), relative(root, file))) add(hit, "data");
  }

  if (scanned === 0) {
    console.error("check-placeholders: no built HTML found. Run `astro build` first.");
    process.exit(1);
  }
  if (report.size === 0) {
    console.log(`check-placeholders: ${scanned} pages clean.`);
    return;
  }

  console.log(`\ncheck-placeholders: ${report.size} unresolved placeholder(s) across ${scanned} pages:`);
  for (const [hit, pages] of [...report].sort((a, b) => b[1].length - a[1].length)) {
    const where = pages[0] === "data" ? "" : pages.length > 3 ? `  (${pages.length} pages)` : `  (${pages.join(", ")})`;
    console.log(`  - ${hit}${where}`);
  }

  if (mode === "strict") {
    console.error(
      "\nProduction build blocked: resolve every TODO(content) and [placeholder] first." +
        "\n(Preview builds: set PLACEHOLDER_CHECK=warn.)",
    );
    process.exit(1);
  }
  console.log("\n(warn mode: not failing this build)");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main();
}
