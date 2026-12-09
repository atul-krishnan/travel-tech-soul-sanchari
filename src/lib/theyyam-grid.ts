// Labels and shading for the Theyyam month grid. Plain functions with no
// astro:content import, so the server render and the page script agree.
// Built by hand: ICU releases differ on commas in Intl date patterns.
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const date = (day: string) => new Date(day + "T00:00:00Z");
const dayNumber = (day: string) => Number(day.slice(8, 10));
const monthIndex = (day: string) => Number(day.slice(5, 7)) - 1;

/** 0 for no festivals, then 1–4 for 1–5, 6–10, 11–15 and 16 or more. */
export function heat(count: number) {
  return count === 0 ? 0 : count <= 5 ? 1 : count <= 10 ? 2 : count <= 15 ? 3 : 4;
}

/** "December 2026" for "2026-12". */
export function monthTitle(month: string) {
  return MONTHS[Number(month.slice(5, 7)) - 1] + " " + month.slice(0, 4);
}

/** "December" for "2026-12". */
export function monthName(month: string) {
  return MONTHS[Number(month.slice(5, 7)) - 1];
}

/** "Wednesday 9 December" for "2026-12-09". */
export function longDay(day: string) {
  return WEEKDAYS[date(day).getUTCDay()] + " " + dayNumber(day) + " " + MONTHS[monthIndex(day)];
}

/** "9 December 2026" for "2026-12-09". */
export function fullDay(day: string) {
  return dayNumber(day) + " " + MONTHS[monthIndex(day)] + " " + day.slice(0, 4);
}

/** "11 Dec – 14 Dec", or "24 Dec" for a single day. */
export function shortRange(start: string, end: string) {
  const short = (day: string) => dayNumber(day) + " " + MONTHS[monthIndex(day)].slice(0, 3);
  return start === end ? short(start) : short(start) + " – " + short(end);
}

/** "11–14 December", "29 December – 2 January" or "24 December". */
export function spanLabel(start: string, end: string) {
  const long = (day: string) => dayNumber(day) + " " + MONTHS[monthIndex(day)];
  if (start === end) return long(start);
  if (start.slice(0, 7) === end.slice(0, 7)) return dayNumber(start) + "–" + long(end);
  return long(start) + " – " + long(end);
}

/** "11–13 Dec", "29 Dec – 2 Jan" or "24 Dec". */
export function compactRange(start: string, end: string) {
  const short = (day: string) => dayNumber(day) + " " + MONTHS[monthIndex(day)].slice(0, 3);
  if (start === end) return short(start);
  if (start.slice(0, 7) === end.slice(0, 7)) return dayNumber(start) + "–" + short(end);
  return short(start) + " – " + short(end);
}

/** "11–14 December 2026", or "29 December 2026 – 2 January 2027" across a new year. */
export function datesLine(start: string, end: string) {
  return start.slice(0, 4) === end.slice(0, 4) ? spanLabel(start, end) + " " + end.slice(0, 4) : fullDay(start) + " – " + fullDay(end);
}
