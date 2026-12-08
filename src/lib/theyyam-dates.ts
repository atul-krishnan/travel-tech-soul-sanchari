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
  const parts = indiaDate.formatToParts(now);
  return ["year", "month", "day"].map((type) => parts.find((part) => part.type === type)!.value).join("-");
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

const monthName = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", month: "long", year: "numeric" });
const calendarDay = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" });

export function validMonth(month: string) {
  return /^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(month) && month < "9999-12";
}

export function shiftMonth(month: string, offset: number) {
  const date = utcDate(month + "-01");
  date.setUTCMonth(date.getUTCMonth() + offset);
  return date.toISOString().slice(0, 7);
}

export function monthDays(month: string) {
  const first = month + "-01";
  const next = shiftMonth(month, 1) + "-01";
  const days: string[] = [];
  for (let day = first; day < next; day = addDays(day, 1)) days.push(day);
  return { days, offset: (utcDate(first).getUTCDay() + 6) % 7 };
}

export function formatCalendarMonth(month: string) {
  return monthName.format(utcDate(month + "-01"));
}

export function formatCalendarDay(day: string) {
  // ICU releases differ on whether this pattern puts a comma before the year.
  const parts = calendarDay.formatToParts(utcDate(day));
  return ["weekday", "day", "month", "year"].map((type) => parts.find((part) => part.type === type)!.value).join(" ");
}
