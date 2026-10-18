#!/usr/bin/env node
// Renders the favicon set and avatar from the SS monogram (option 5).
//   node design/logo/build-icons.mjs
import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const svg = await readFile(`${root}public/favicon.svg`);
const png = (size) => sharp(svg, { density: Math.max(72, size * 2) }).resize(size, size).png().toBuffer();

for (const size of [16, 32, 48, 64]) await writeFile(`${root}public/favicon-${size}x${size}.png`, await png(size));
// iOS rounds the corners itself, so the touch icon is a full-bleed square.
const full = Buffer.from(svg.toString().replace(/rx="14"/, 'rx="0"'));
await writeFile(`${root}public/apple-touch-icon.png`, await sharp(full, { density: 400 }).resize(180, 180).png().toBuffer());
await writeFile(`${root}design/logo/avatar-1024.png`, await sharp(full, { density: 600 }).resize(1024, 1024).png().toBuffer());

// favicon.ico: PNG payloads at 16, 32 and 48.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const head = Buffer.alloc(6);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const dir = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(images[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += images[i].length;
  return e;
});
await writeFile(`${root}public/favicon.ico`, Buffer.concat([head, ...dir, ...images]));
console.log("icons written");
