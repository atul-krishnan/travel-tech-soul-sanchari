import type { APIContext } from "astro";
import { robotsTxt } from "@/lib/robots";

export function GET({ site }: APIContext) {
  return new Response(robotsTxt(new URL("/sitemap-index.xml", site).href), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
