import { describe, expect, it } from "vitest";
import { addDays, formatRitualTime, overlaps, todayInIndia, weekendFrom } from "../../src/lib/theyyam-dates";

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
