import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getStories, storyUrl } from "@/lib/content";
import { site } from "@/lib/site";

export async function GET(context: APIContext) {
  const stories = (await getStories()).filter((s) => s.data.published);
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: stories.map((s) => ({
      title: s.data.title,
      description: s.data.dek,
      link: storyUrl(s),
      pubDate: s.data.published,
      categories: s.data.tags,
    })),
    customData: "<language>en-in</language>",
  });
}
