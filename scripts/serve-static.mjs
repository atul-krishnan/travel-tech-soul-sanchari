#!/usr/bin/env node
// Serves the built static site (.vercel/output/static) with clean URLs and
// gzip, close to how Vercel serves it. Used by Lighthouse CI.
//   node scripts/serve-static.mjs [port]
import http from "node:http";
import { gzipSync } from "node:zlib";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../.vercel/output/static", import.meta.url));
const port = Number(process.argv[2] ?? 4400);
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".xml": "application/xml", ".txt": "text/plain", ".svg": "image/svg+xml", ".woff2": "font/woff2",
  ".avif": "image/avif", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".ico": "image/x-icon",
};
const compressible = /\.(html|css|js|json|xml|txt|svg)$/;

async function isFile(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

http
  .createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
    for (const candidate of [path, join(path, "index.html"), `${path}.html`]) {
      const file = join(root, candidate);
      if (!file.startsWith(root) || !(await isFile(file))) continue;
      const body = await readFile(file);
      const gzip = compressible.test(file) && /gzip/.test(req.headers["accept-encoding"] ?? "");
      res.writeHead(200, {
        "Content-Type": types[extname(file)] ?? "application/octet-stream",
        "Cache-Control": file.includes("/_astro/") ? "public, max-age=31536000, immutable" : "no-cache",
        Vary: "Accept-Encoding",
        ...(gzip ? { "Content-Encoding": "gzip" } : {}),
      });
      return res.end(gzip ? gzipSync(body) : body);
    }
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  })
  .listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
