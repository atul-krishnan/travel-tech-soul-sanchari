import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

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
