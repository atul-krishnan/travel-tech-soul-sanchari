import { describe, expect, it } from "vitest";
import { inMonth, listJoin, monthFromParams, monthParams, monthPath, seasonMonths, topLocalities, upcoming, whenLabel } from "../../src/lib/theyyam-hubs";
import { monthPagePath } from "../../src/lib/sitemap.mjs";
import { festivalEventLd, itemListLd } from "../../src/lib/schema";

const listings = [
  { start: "2026-12-30", end: "2027-01-02", village: "Madayi" },
  { start: "2027-01-10", end: "2027-01-10", village: "Payyannur, Kokkanisseri" },
  { start: "2027-02-01", end: "2027-02-03", village: "Payyannur" },
];

describe("calendar landing pages", () => {
  it("names month pages by year and month, and reads them back", () => {
    expect(monthParams("2027-01")).toEqual({ year: "2027", month: "january" });
    expect(monthPath("2026-12")).toBe("/theyyam-calendar/2026/december");
    expect(monthFromParams("2027", "February")).toBe("2027-02");
    expect(monthFromParams("2027", "smarch")).toBeNull();
  });

  it("matches the sitemap's month URLs", () => {
    for (const month of ["2026-11", "2026-12", "2027-01", "2027-05"]) expect(monthPagePath(month)).toBe(monthPath(month));
  });

  it("counts a festival in every month it touches", () => {
    expect(seasonMonths(listings)).toEqual(["2026-12", "2027-01", "2027-02"]);
    expect(inMonth(listings, "2027-01").map(({ start }) => start)).toEqual(["2026-12-30", "2027-01-10"]);
  });

  it("keeps listings still running today and those starting within the window", () => {
    expect(upcoming(listings, "2027-01-01", 10).map(({ start }) => start)).toEqual(["2026-12-30", "2027-01-10"]);
  });

  it("labels today, tomorrow and the weekend", () => {
    // 2027-01-01 is a Friday: the weekend is 2–3 January.
    expect(whenLabel({ start: "2026-12-30", end: "2027-01-02" }, "2027-01-01")).toBe("today");
    expect(whenLabel({ start: "2027-01-02", end: "2027-01-02" }, "2027-01-01")).toBe("tomorrow");
    expect(whenLabel({ start: "2027-01-03", end: "2027-01-04" }, "2027-01-01")).toBe("weekend");
    expect(whenLabel({ start: "2027-01-10", end: "2027-01-10" }, "2027-01-01")).toBe("later");
  });

  it("ranks localities by listings and joins names in plain English", () => {
    expect(topLocalities(listings, 2)).toEqual(["Payyannur", "Madayi"]);
    expect(listJoin(["Kannur"])).toBe("Kannur");
    expect(listJoin(["A", "B", "C"])).toBe("A, B and C");
  });
});

describe("calendar JSON-LD", () => {
  it("describes a festival as an offline event at a Kerala shrine", () => {
    const ld = festivalEventLd({
      name: "Theyyam festival at Madayi Kavu", description: "d", url: "/theyyam-calendar/x",
      start: "2027-02-06", end: "2027-02-09", status: "cancelled", shrine: "Madayi Kavu", locality: "Madayi", district: "Kannur",
    }, "https://www.soulsanchari.com");
    expect(ld).toMatchObject({
      "@type": "Event",
      url: "https://www.soulsanchari.com/theyyam-calendar/x",
      startDate: "2027-02-06",
      eventStatus: "https://schema.org/EventCancelled",
      location: { "@type": "Place", name: "Madayi Kavu", address: { addressRegion: "Kannur, Kerala", addressCountry: "IN" } },
    });
  });

  it("numbers list items from one", () => {
    const ld = itemListLd("List", [{ name: "a", url: "/a" }, { name: "b", url: "/b" }], "https://example.com");
    expect(ld.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(ld.numberOfItems).toBe(2);
  });
});
