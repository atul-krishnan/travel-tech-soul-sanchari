// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import { legacyRedirects } from "./src/lib/redirects.mjs";
import { sitemapData } from "./src/lib/sitemap.mjs";

const SITE = process.env.SITE_URL ?? "https://www.soulsanchari.com";
const { lastmod, hidden } = sitemapData(fileURLToPath(new URL(".", import.meta.url)));
/** @param {string} file */
const font = (file) => `./src/assets/fonts/${file}.woff2`;

export default defineConfig({
  site: SITE,
  trailingSlash: "never",
  devToolbar: { enabled: false },
  output: "static",
  adapter: vercel({ webAnalytics: { enabled: false } }),
  integrations: [
    mdx(),
    sitemap({
      // /theyyam is the noindex DM guide (see src/pages/theyyam.astro), so it stays out too, and so does /links (the noindex Instagram bio page).
      filter: (page) => !/\/(saved|thanks|404|theyyam|links)(\/|$)/.test(page) && !hidden.includes(new URL(page).pathname.replace(/(.)\/$/, "$1")),
      serialize: (item) => ({ ...item, lastmod: lastmod(new URL(item.url).pathname.replace(/(.)\/$/, "$1")) }),
    }),
  ],
  redirects: legacyRedirects,
  // Inline CSS (about 20 KB per page) so first paint does not wait on extra requests.
  build: { inlineStylesheets: "always" },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Cormorant Garamond",
      cssVariable: "--font-display",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [
          { weight: 500, style: "normal", display: "swap", src: [font("cormorant-garamond-latin-500-normal")] },
          { weight: 600, style: "normal", display: "swap", src: [font("cormorant-garamond-latin-600-normal")] },
          { weight: 500, style: "italic", display: "swap", src: [font("cormorant-garamond-latin-500-italic")] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-text",
      fallbacks: ["Arial", "sans-serif"],
      options: {
        variants: [
          { weight: 400, style: "normal", display: "swap", src: [font("inter-latin-400-normal")] },
          { weight: 500, style: "normal", display: "swap", src: [font("inter-latin-500-normal")] },
          { weight: 600, style: "normal", display: "swap", src: [font("inter-latin-600-normal")] },
        ],
      },
    },
  ],
});
