import { getCollection, type CollectionEntry } from "astro:content";
import { REGIONS, SECTIONS } from "@/content.config";

export type Story = CollectionEntry<"stories">;
export type Destination = CollectionEntry<"destinations">;
export type Resource = CollectionEntry<"resources">;
export type Prompt = CollectionEntry<"prompts">;

export const storyUrl = (s: Story | string) => `/blog/${typeof s === "string" ? s : s.id}`;
export const destinationUrl = (d: Destination | string) => `/destinations/${typeof d === "string" ? d : d.id}`;
export const resourceUrl = (r: Resource | string) => `/resources/${typeof r === "string" ? r : r.id}`;
export const promptUrl = (p: Prompt | string) => `/prompts/${typeof p === "string" ? p : p.id}`;

export const sectionLabel = (s: Story) => SECTIONS[s.data.section];
export const regionLabel = (d: Destination) => REGIONS[d.data.region];

/** Eyebrow line for cards: "Data story · Kerala · 6 min" or "Road trips · 7 min". */
export function storyEyebrow(s: Story, opts: { readTime?: boolean; long?: boolean } = {}) {
  const { readTime = true, long = false } = opts;
  const parts = [s.data.label ?? sectionLabel(s)];
  if (readTime) parts.push(`${s.data.readTime} min${long ? " read" : ""}`);
  return parts.join(" · ");
}

const time = (s: Story) => (s.data.published ? s.data.published.getTime() : Number.POSITIVE_INFINITY);

/** Published (non-draft) stories, newest first. Undated stories sort first. */
export async function getStories() {
  const all = await getCollection("stories", (s) => !s.data.draft);
  return all.sort((a, b) => time(b) - time(a) || a.data.title.localeCompare(b.data.title));
}

export async function getDestinations() {
  const all = await getCollection("destinations");
  return all.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export async function getResources() {
  const all = await getCollection("resources");
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getPrompts() {
  const all = await getCollection("prompts");
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export const storiesFor =(stories: Story[], destinationId: string) =>
  stories.filter((s) => s.data.destinations.some((d) => d.id === destinationId));

export const byId = <T extends { id: string }>(list: T[], id: string) => {
  const found = list.find((x) => x.id === id);
  if (!found) throw new Error(`Content entry not found: ${id}`);
  return found;
};

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
