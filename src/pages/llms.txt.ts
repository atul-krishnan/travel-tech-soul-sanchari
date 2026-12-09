// llms.txt (https://llmstxt.org): a plain map of the site for language-model crawlers.
// Built from the same collections as the pages, so it lists only live, indexable URLs.
import type { APIContext } from "astro";
import { destinationUrl, getDestinations, getResources, getStories, resourceUrl, storyUrl, type Story } from "@/lib/content";
import { site } from "@/lib/site";

export async function GET({ site: base }: APIContext) {
  const abs = (path: string) => new URL(path, base).href;
  const stories = (await getStories()).filter((s) => !s.data.noindex);
  const destinations = await getDestinations();
  const resources = await getResources();

  const storyLine = (s: Story) => `- [${s.data.seoTitle ?? s.data.title}](${abs(storyUrl(s))}): ${s.data.seoDescription ?? s.data.dek}`;
  const guides = stories.filter((s) => s.data.kind === "field-guide");
  const data = stories.filter((s) => s.data.kind === "data-story");
  const rest = stories.filter((s) => s.data.kind === "standard");

  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description} An independent travel publication edited by ${site.editor}, published by ${site.publisher}.`,
    "",
    "Every story lists its sources. Data stories link the tables they use and say what the numbers cannot tell you. Corrections are made on the page with a dated note.",
    "",
    "## Field guides",
    "",
    ...guides.map(storyLine),
    "",
    "## Data stories",
    "",
    ...data.map(storyLine),
    "",
    "## Theyyam calendar",
    "",
    `- [Theyyam calendar 2026–27](${abs("/theyyam-calendar")}): festival dates at shrines in Kannur and Kasaragod, each with its sources, a map link and visitor-access status.`,
    `- [Theyyam today](${abs("/theyyam-calendar/today")}): festivals running today, tomorrow and this weekend.`,
    `- [Kannur Theyyam calendar](${abs("/theyyam-calendar/kannur")}) and [Kasaragod Theyyam calendar](${abs("/theyyam-calendar/kasaragod")}): upcoming dates by district.`,
    "",
    "## Destinations",
    "",
    ...destinations.map((d) => `- [${d.data.seoTitle ?? d.data.name}](${abs(destinationUrl(d))}): ${d.data.seoDescription ?? d.data.summary}`),
    "",
    "## Resources",
    "",
    ...resources.map((r) => `- [${r.data.title}](${abs(resourceUrl(r))}): ${r.data.seoDescription ?? r.data.description}`),
    "",
    "## About and editorial standards",
    "",
    `- [About ${site.name}](${abs("/about")}): who edits it, how it is reported and how to reach us.`,
    `- [Editorial standards](${abs("/about#standards")}): visits, consent, sourcing and corrections.`,
    `- [Inner Journeys](${abs("/inner-journeys")}): sourced guides to yoga, meditation and wellness in India.`,
    "",
    "## Optional",
    "",
    ...rest.map(storyLine),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
