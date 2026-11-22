import { getCollection, type CollectionEntry } from "astro:content";

export const districts = { kannur: "Kannur", kasaragod: "Kasaragod" } as const;
export const calendarPath = "/theyyam-calendar";
export type Festival = CollectionEntry<"theyyam">;

export function festivalUrl(id: string) {
  return calendarPath + "/" + id;
}

export function getFestivals() {
  return getCollection("theyyam", ({ data }) => import.meta.env.DEV || Boolean(data.approval));
}
