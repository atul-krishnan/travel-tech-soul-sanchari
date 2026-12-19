// Pure helpers for the Theyyam calendar's landing pages (today, month and district).
// Kept free of astro:content so they can be unit tested.
import { addDays, overlaps, shiftMonth, weekendFrom } from "./theyyam-dates";

export const calendarPath = "/theyyam-calendar";
export const todayPath = calendarPath + "/today";

/** Districts with enough listings for their own page. Kozhikode has one listing, so it waits. */
export const districtPages = ["kannur", "kasaragod"] as const;
export type DistrictPage = (typeof districtPages)[number];

export function districtPath(district: DistrictPage) {
  return calendarPath + "/" + district;
}

const monthNames = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** "2027-01" → { year: "2027", month: "january" }, the route params for /theyyam-calendar/2027/january. */
export function monthParams(month: string) {
  const [year, number] = month.split("-");
  return { year, month: monthNames[Number(number) - 1] };
}

/** Route params back to "2027-01", or null when they do not name a month. */
export function monthFromParams(year: string, name: string) {
  const index = monthNames.indexOf(name.toLowerCase());
  if (!/^\d{4}$/.test(year) || index < 0) return null;
  return year + "-" + String(index + 1).padStart(2, "0");
}

export function monthPath(month: string) {
  const { year, month: name } = monthParams(month);
  return calendarPath + "/" + year + "/" + name;
}

interface Dated {
  start: string;
  end: string;
}

/** Every month that at least one listing overlaps, in order. A festival spanning two months counts in both. */
export function seasonMonths(listings: Dated[]) {
  const months = new Set<string>();
  for (const { start, end } of listings) {
    for (let month = start.slice(0, 7); month <= end.slice(0, 7); month = shiftMonth(month, 1)) months.add(month);
  }
  return [...months].sort();
}

export function monthRange(month: string) {
  return { from: month + "-01", to: addDays(shiftMonth(month, 1) + "-01", -1) };
}

export function inMonth<T extends Dated>(listings: T[], month: string) {
  const { from, to } = monthRange(month);
  return listings.filter(({ start, end }) => overlaps(start, end, from, to));
}

/** Upcoming listings: still running on `today`, starting within `days` days. */
export function upcoming<T extends Dated>(listings: T[], today: string, days: number) {
  return listings.filter(({ start, end }) => overlaps(start, end, today, addDays(today, days)));
}

export type When = "today" | "tomorrow" | "weekend" | "later";

/** Which label a listing gets on the Today page. The same logic runs in the browser, so the page stays right between builds. */
export function whenLabel({ start, end }: Dated, today: string): When {
  if (overlaps(start, end, today, today)) return "today";
  const tomorrow = addDays(today, 1);
  if (overlaps(start, end, tomorrow, tomorrow)) return "tomorrow";
  const weekend = weekendFrom(today);
  if (overlaps(start, end, weekend.from, weekend.to)) return "weekend";
  return "later";
}

/** The calendar season these pages describe. */
export const season = "2026–27";

/** The most-listed places, by the first part of the village field ("Koyonkara, Trikaripur" → "Koyonkara"). */
export function topLocalities(listings: { village: string }[], count: number) {
  const tally = new Map<string, number>();
  for (const { village } of listings) {
    const place = village.split(",")[0].trim();
    tally.set(place, (tally.get(place) ?? 0) + 1);
  }
  return [...tally].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, count).map(([place]) => place);
}

/** "A, B and C" */
export function listJoin(items: string[]) {
  return items.length < 2 ? items.join("") : items.slice(0, -1).join(", ") + " and " + items.at(-1);
}

/** Season facts quoted on several pages. Source: Kerala Tourism, via the Parassinikadavu story. */
export const seasonFaq = {
  question: "When is the Theyyam season?",
  answer: "Kerala Tourism puts the season from the 10th of the Malayalam month Thulam, around late October, to the middle of Edavam, around the end of May. Each performance follows its own shrine's calendar, and the Muthappan temple at Parassinikadavu holds Theyyam every day of the year.",
};

export const keralaTheyyamFaqs = [
  {
    question: "Where can I see Theyyam in Kerala?",
    answer: "Start with Kannur and Kasaragod in North Malabar. Choose a kavu from the calendar and check visitor access before you travel. Kerala Tourism describes daily Theyyam worship at Parassinikadavu Muthappan Temple in Kannur.",
  },
  seasonFaq,
  {
    question: "How do I plan a first Theyyam visit?",
    answer: "Choose one ritual and confirm its time, visitor access and photography rules with the kavu. If it takes place at night, arrange a ride back before you leave your stay.",
  },
];
