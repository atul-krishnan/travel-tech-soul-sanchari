// WhatsApp enquiries for Theyyam visits. Nothing here imports astro:content,
// so page scripts can build the same messages the server renders.
import { socials } from "./site";

export const helpOptions = ["stay", "vehicle", "guide", "trip"] as const;
export type Help = (typeof helpOptions)[number];

const BLANK = "";
// Built by hand: ICU releases differ on commas in Intl weekday patterns.
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function helpLabel(help: Help, district: string) {
  return { stay: "Stay", vehicle: "Vehicle", guide: "Storyteller / guide", trip: `Full ${district} trip` }[help];
}

function helpText(help: Help, district: string) {
  return { stay: "stay", vehicle: "a vehicle", guide: "a storyteller / guide", trip: `a wider ${district} trip` }[help];
}

/** "Fri 11" for a YYYY-MM-DD date. */
export function nightShort(day: string) {
  return WEEKDAYS[new Date(day + "T00:00:00Z").getUTCDay()] + " " + Number(day.slice(8, 10));
}

/** "Fri 11 Dec" for a YYYY-MM-DD date. */
export function nightLabel(day: string) {
  return nightShort(day) + " " + MONTHS[Number(day.slice(5, 7)) - 1];
}

export function whatsAppLink(text: string) {
  const link = new URL(socials.find(({ label }) => label === "WhatsApp")!.href);
  link.searchParams.set("text", text);
  return link.href;
}

export interface VisitEnquiry {
  festival: string;
  shrine: string;
  district: string;
  /** The festival's date range as shown on the page. */
  dates: string;
  nights?: string[];
  people?: number;
  startingFrom?: string;
  help?: Help[];
}

export function visitEnquiry({ shrine, district, dates, nights = [], people, startingFrom = "", help = [] }: VisitEnquiry) {
  const wanted = help.map((item) => helpText(item, district));
  return `Theyyam at ${shrine}, ${district} (${dates})\n\nHi Verv, we’d like to visit this Theyyam. Can you help us plan?\n\n` +
    `Nights: ${nights.length ? nights.join(", ") : BLANK}\n` +
    `Group size: ${people ?? BLANK}\n` +
    `Starting from: ${startingFrom.trim() || BLANK}\n` +
    `I’d like help with: ${wanted.length ? wanted.join(", ") : BLANK}`;
}

/** A trip built around one festival, with other kavus in the same district. */
export function tripEnquiry({ festival, shrine, district, dates }: VisitEnquiry) {
  return `Custom ${district} trip · ${festival} at ${shrine} (${dates})\n\nHi Verv, we’d like a trip around this festival, with other Theyyams nearby if possible.\n\n` +
    `Days we have: ${BLANK}\nGroup size: ${BLANK}\nStarting from: ${BLANK}\nI’d like help with: ${BLANK}`;
}

/** One night chosen on the month grid. */
export function nightEnquiry(day: string, district?: string) {
  const where = district ? `in ${district}` : "in Kannur or Kasaragod";
  return `Theyyam night ${where} · ${nightLabel(day)}\n\nHi Verv, we’d like to see Theyyam on this night. Could you suggest a kavu and help us plan?\n\n` +
    `Group size: ${BLANK}\nStarting from: ${BLANK}\nI’d like help with: ${BLANK}`;
}
