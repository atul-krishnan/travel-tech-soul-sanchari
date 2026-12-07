const INDIA = "Asia/Kolkata";
const DAY = 86_400_000;
const indiaDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: INDIA, year: "numeric", month: "2-digit", day: "2-digit",
});
const compactDate = new Intl.DateTimeFormat("en-IN", {
  timeZone: "UTC", day: "numeric", month: "short", year: "numeric",
});
const longDate = new Intl.DateTimeFormat("en-IN", {
  timeZone: "UTC", weekday: "long", day: "numeric", month: "long",
});
const weekday = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", weekday: "long" });
const ritualTime = new Intl.DateTimeFormat("en-IN", {
  timeZone: INDIA, hour: "numeric", minute: "2-digit", hour12: true,
});

function utcDate(date: string) {
  return new Date(date + "T00:00:00Z");
}

export function todayInIndia(now = new Date()) {
  return indiaDate.format(now);
}

export function addDays(date: string, days: number) {
  return new Date(utcDate(date).getTime() + days * DAY).toISOString().slice(0, 10);
}

export function weekendFrom(today: string) {
  const weekday = utcDate(today).getUTCDay();
  if (weekday === 0) return { from: today, to: today };
  const saturday = addDays(today, 6 - weekday);
  return { from: saturday, to: addDays(saturday, 1) };
}

export function overlaps(start: string, end: string, from: string, to: string) {
  return (!from || end >= from) && (!to || start <= to);
}

export function formatDate(date: string) {
  return compactDate.format(utcDate(date));
}

export function formatDateRange(start: string, end: string) {
  return start === end ? formatDate(start) : compactDate.formatRange(utcDate(start), utcDate(end));
}

export function formatRitualTime(date: string, time: string) {
  const day = utcDate(date);
  const clock = ritualTime.format(new Date(date + "T" + time + ":00+05:30"));
  const overnight = time < "05:00"
    ? " · " + weekday.format(utcDate(addDays(date, -1))) + " night into " + weekday.format(day)
    : "";
  return longDate.format(day) + ", " + clock + " IST" + overnight;
}
