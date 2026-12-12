import { getCollection, type CollectionEntry } from "astro:content";
import { visitEnquiry, whatsAppLink } from "./theyyam-enquiry";
import { formatDateRange } from "./theyyam-dates";
import { calendarPath } from "./theyyam-hubs";

export const districts = { kannur: "Kannur", kasaragod: "Kasaragod", kozhikode: "Kozhikode" } as const;
export { calendarPath };
export type Festival = CollectionEntry<"theyyam">;
type FestivalData = Festival["data"];

export function festivalUrl(id: string) {
  return calendarPath + "/" + id;
}

export function getFestivals({ includeCeremonies = false } = {}) {
  return getCollection("theyyam", ({ data }) =>
    (includeCeremonies || data.eventKind !== "temple-ceremony") &&
    (import.meta.env.DEV || Boolean(data.approval) || data.publishLead)
  );
}

export function festivalStatus(event: FestivalData) {
  if (event.status === "cancelled") return { label: "Cancelled", tone: "closed" };
  if (!event.approval && !event.publishLead) return { label: "Draft · source check needed", tone: "pending" };
  if (event.status === "changed") return { label: "Schedule changed", tone: "pending" };
  if (!event.approval && event.archive) return { label: event.archive.review ? "Date needs verification" : "Listed by Theyyakkalam", tone: "pending" };
  if (!event.approval) return null;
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
  if (event) return whatsAppLink(visitEnquiry({ festival: event.festival, shrine: event.shrine, district: districts[event.district], dates: formatDateRange(event.start, event.end) }));
  return whatsAppLink("Hi VERV team, I’d like help planning a Theyyam trip in Kannur or Kasaragod. I’m interested in dates from the calendar or a trip on my own dates.\n\nTravel date(s) or month: ___\nGroup size: ___\nStarting from: ___\nI’d like help with: ___");
}
