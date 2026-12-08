import { describe, expect, it } from "vitest";
import { addDays, formatCalendarDay, formatRitualTime, monthDays, overlaps, shiftMonth, validMonth, todayInIndia, weekendFrom } from "../../src/lib/theyyam-dates";

describe("Theyyam calendar dates", () => {
  it("starts the new day at midnight in Kerala", () => {
    expect(todayInIndia(new Date("2026-12-31T18:30:00Z"))).toBe("2027-01-01");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });

  it("includes festivals spanning the selected dates and inclusive endpoints", () => {
    expect(overlaps("2026-12-31", "2027-01-03", "2027-01-01", "2027-01-02")).toBe(true);
    expect(overlaps("2026-12-31", "2027-01-03", "2027-01-03", "2027-01-03")).toBe(true);
    expect(overlaps("2026-12-31", "2027-01-03", "2027-01-04", "")).toBe(false);
  });

  it("keeps Sunday in the current weekend and computes the next Saturday on Monday", () => {
    expect(weekendFrom("2027-01-03")).toEqual({ from: "2027-01-03", to: "2027-01-03" });
    expect(weekendFrom("2027-01-04")).toEqual({ from: "2027-01-09", to: "2027-01-10" });
  });

  it("gives an overnight ritual its calendar date and the preceding night", () => {
    expect(formatRitualTime("2027-01-01", "02:00")).toMatch(/Friday.*1 January.*2:00 am IST.*Thursday night into Friday/i);
  });
});

describe("calendar month grid", () => {
  it("formats calendar labels without locale-dependent punctuation", () => {
    expect(formatCalendarDay("2026-12-25")).toBe("Friday 25 December 2026");
  });

  it("uses Monday-first civil dates and includes leap days", () => {
    const february = monthDays("2024-02");
    expect(february.offset).toBe(3);
    expect(february.days).toHaveLength(29);
    expect(february.days.at(-1)).toBe("2024-02-29");
    expect(monthDays("2027-02").offset).toBe(0);
    expect(monthDays("2027-02").days).toHaveLength(28);
  });

  it("rolls across years and rejects malformed URL months", () => {
    expect(shiftMonth("2026-12", 1)).toBe("2027-01");
    expect(shiftMonth("2027-01", -1)).toBe("2026-12");
    expect(validMonth("2027-01")).toBe(true);
    expect(validMonth("2027-13")).toBe(false);
    expect(validMonth("2027-1")).toBe(false);
    expect(validMonth("9999-12")).toBe(false);
  });
});
