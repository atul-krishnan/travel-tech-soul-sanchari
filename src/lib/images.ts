import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

/** JPEG for Open Graph and schema.org `image`: social networks and some crawlers do not read AVIF. */
export async function shareImage(src: ImageMetadata, width = 1200) {
  const w = Math.min(width, src.width);
  const img = await getImage({ src, width: w, format: "jpg" });
  return { src: img.src, width: w, height: Math.round((w * src.height) / src.width) };
}

/** AVIF srcset for <link rel="preload" as="image"> on the LCP hero. */
export async function heroPreload(src: ImageMetadata, sizes: string, widths = [360, 640, 960, 1280, 1600]) {
  const usable = widths.filter((w) => w <= src.width);
  const imgs = await Promise.all(usable.map((width) => getImage({ src, width, format: "avif" })));
  return {
    href: imgs[imgs.length - 1].src,
    srcset: imgs.map((img, i) => `${img.src} ${usable[i]}w`).join(", "),
    sizes,
  };
}
