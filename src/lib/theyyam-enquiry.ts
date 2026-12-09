// WhatsApp enquiries for Theyyam visits. Nothing here imports astro:content,
// so page scripts can build the same messages the server renders.
import { socials } from "./site";

export const helpOptions = ["stay", "vehicle", "guide", "trip"] as const;
export type Help = (typeof helpOptions)[number];

const BLANK = "___";
const nightFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" });

export function helpLabel(help: Help, district: string) {
  return { stay: "Stay", vehicle: "Vehicle", guide: "Storyteller / guide", trip: `Custom ${district} trip` }[help];
}

function helpText(help: Help, district: string) {
  return { stay: "stay", vehicle: "a vehicle", guide: "a storyteller / guide", trip: `a custom ${district} trip` }[help];
}

/** "Fri 11 Dec" for a YYYY-MM-DD date. */
export function nightLabel(day: string) {
  return nightFormat.format(new Date(day + "T00:00:00Z"));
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

export function visitEnquiry({ festival, shrine, district, dates, nights = [], people, startingFrom = "", help = [] }: VisitEnquiry) {
  const wanted = help.map((item) => helpText(item, district));
  return `Hi VERV team, we’d like to visit ${shrine} in ${district} for the ${festival} (${dates}). If those dates don’t work, we’d like to discuss other dates.\n\n` +
    `Nights: ${nights.length ? nights.join(", ") : BLANK}\n` +
    `Group size: ${people ?? BLANK}\n` +
    `Starting from: ${startingFrom.trim() || BLANK}\n` +
    `I’d like help with: ${wanted.length ? wanted.join(", ") : BLANK}`;
}

/** A trip built around one festival, with other kavus in the same district. */
export function tripEnquiry({ festival, shrine, district, dates }: VisitEnquiry) {
  return `Hi VERV team, we’d like a custom ${district} trip around ${festival} at ${shrine} (${dates}), with other Theyyams nearby if possible.\n\n` +
    `Days we have: ${BLANK}\nGroup size: ${BLANK}\nStarting from: ${BLANK}\nI’d like help with: ${BLANK}`;
}

/** One night chosen on the month grid. */
export function nightEnquiry(day: string, district?: string) {
  const where = district ? `in ${district}` : "in Kannur or Kasaragod";
  return `Hi VERV team, we’d like to see Theyyam ${where} on ${nightLabel(day)}. Could you suggest a kavu and help us plan?\n\n` +
    `Group size: ${BLANK}\nStarting from: ${BLANK}\nI’d like help with: ${BLANK}`;
}
