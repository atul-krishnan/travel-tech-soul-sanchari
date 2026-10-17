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
    hits.push(m[0].replace(/\s*-->$/, "").trim());
  }
  const text = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|template|svg)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ");
  // A placeholder is a bracketed phrase starting with a capital letter, e.g.
  // [Date], [Caption: ...], [Two or three paragraphs ...], [add photo].
  for (const m of text.matchAll(/\[(?:[A-Z][^\]]{1,240}|add [^\]]{1,80})\]/g)) {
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

  const outDirs = [join(root, "dist"), join(root, ".vercel/output/static")];
  const report = new Map();
  let scanned = 0;
  for (const dir of outDirs) {
    if (!(await stat(dir).catch(() => null))) continue;
    for await (const file of walkFiles(dir)) {
      if (!file.endsWith(".html")) continue;
      scanned++;
      const hits = findPlaceholders(await readFile(file, "utf8"));
      if (hits.length) report.set(relative(root, file), [...new Set(hits)]);
    }
  }

  const dataDir = join(root, "src/data");
  for await (const file of walkFiles(dataDir)) {
    if (!file.endsWith(".json")) continue;
    const hits = findDataTodos(JSON.parse(await readFile(file, "utf8")), relative(root, file));
    if (hits.length) report.set(relative(root, file), hits);
  }

  if (scanned === 0) {
    console.error("check-placeholders: no built HTML found. Run `astro build` first.");
    process.exit(1);
  }

  const total = [...report.values()].reduce((n, h) => n + h.length, 0);
  if (total === 0) {
    console.log(`check-placeholders: ${scanned} pages clean.`);
    return;
  }

  console.log(`\ncheck-placeholders: ${total} unresolved placeholder(s) in ${report.size} file(s):`);
  for (const [file, hits] of report) {
    console.log(`  ${file}`);
    for (const h of hits.slice(0, 12)) console.log(`    - ${h}`);
    if (hits.length > 12) console.log(`    … and ${hits.length - 12} more`);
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
