import { getCollection, type CollectionEntry } from "astro:content";
import { socials } from "./site";
import { formatDateRange } from "./theyyam-dates";

export const districts = { kannur: "Kannur", kasaragod: "Kasaragod" } as const;
export const calendarPath = "/theyyam-calendar";
export type Festival = CollectionEntry<"theyyam">;
type FestivalData = Festival["data"];

export function festivalUrl(id: string) {
  return calendarPath + "/" + id;
}

export function getFestivals() {
  return getCollection("theyyam", ({ data }) => import.meta.env.DEV || Boolean(data.approval) || data.publishLead);
}

export function festivalStatus(event: FestivalData) {
  if (event.status === "cancelled") return { label: "Cancelled", tone: "closed" };
  if (!event.approval && !event.publishLead) return { label: "Draft · source check needed", tone: "pending" };
  if (!event.approval) return { label: "Awaiting committee confirmation", tone: "pending" };
  if (event.status === "changed") return { label: "Schedule changed", tone: "pending" };
  if (event.approval.visitors === "welcome") return { label: "Visitors welcome", tone: "open" };
  if (event.approval.visitors === "ask-first") return { label: "Ask the committee first", tone: "pending" };
  return { label: "Visitor access restricted", tone: "closed" };
}

export function festivalMaps(event: FestivalData) {
  if (event.directionsUrl) return { href: event.directionsUrl, label: "Open in Google Maps" };
  const query = [event.shrine, event.village, districts[event.district], "Kerala"].join(", ");
  const params = new URLSearchParams({ api: "1", query });
  return { href: "https://www.google.com/maps/search/?" + params, label: "Search Google Maps" };
}

export function planningWhatsApp(event?: FestivalData) {
  const link = new URL(socials.find(({ label }) => label === "WhatsApp")!.href);
  const text = event
    ? "Hi Soul Sanchari, I’m planning to visit Theyyam at " + event.shrine + " (" +
      formatDateRange(event.start, event.end) + "). Could you help me check the dates, visitor access and how to get there?"
    : "Hi Soul Sanchari, I’m planning a Theyyam visit in North Malabar. Could you help me check dates and visitor access?";
  link.searchParams.set("text", text);
  return link.href;
}
