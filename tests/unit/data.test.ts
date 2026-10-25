import { describe, expect, it } from "vitest";
import keralaRaw from "@/data/kerala-tourism.json";
import innerJourneysRaw from "@/data/inner-journeys.json";
import {
  ij,
  ijText,
  innerJourneys,
  innerJourneysSchema,
  JUNE_TO_MAY,
  kannurRainfall,
  kerala,
  keralaText,
  keralaTourism,
  keralaTourismSchema,
  rain,
  rainText,
  seasonIntensity,
  theyyamSeason,
  sumDistricts,
  varanasi,
  varanasiText,
  varanasiTourism,
  varanasiTourismSchema,
  whenToGo,
} from "@/lib/data";
import { lakh } from "@/lib/format";
import varanasiRaw from "@/data/varanasi-tourism.json";
import { readdirSync, readFileSync } from "node:fs";

describe("src/data files", () => {
  it("every data file carries source, url and retrieved", () => {
    for (const f of readdirSync("src/data").filter((f) => f.endsWith(".json"))) {
      const json = JSON.parse(readFileSync(`src/data/${f}`, "utf8"));
      expect(json.source, f).toBeTypeOf("string");
      expect(json.url, f).toMatch(/^https:\/\//);
      expect(json.retrieved, f).toBeTypeOf("string");
    }
  });
});

describe("Kerala tourism 2024", () => {
  it("district figures sum to the Kerala totals", () => {
    expect(sumDistricts("domestic")).toBe(keralaTourism.totals_2024.domestic);
    expect(sumDistricts("foreign")).toBe(keralaTourism.totals_2024.foreign);
  });

  it("the latest trend year matches the district totals", () => {
    const latest = keralaTourism.trend.at(-1)!;
    expect(latest.domestic).toBe(keralaTourism.totals_2024.domestic);
    expect(latest.foreign).toBe(keralaTourism.totals_2024.foreign);
  });

  it("rejects a data file that has lost its source", () => {
    const { source: _drop, ...rest } = keralaRaw;
    expect(() => keralaTourismSchema.parse(rest)).toThrow();
  });

  it("derives the shares quoted in the boards", () => {
    expect(kerala.northDomestic).toBe(1_142_551);
    expect(kerala.northForeign).toBe(6_424);
    expect(keralaText.northDomesticShare).toBe("5.1%");
    expect(keralaText.northForeignShare).toBe("0.9%");
    expect(keralaText.topForeignVsNorthTimes).toBe("42×");
    expect(kerala.topForeign.name).toBe("Ernakulam");
  });

  it("indexes the trend to 2019 = 100", () => {
    expect(kerala.index[0]).toEqual({ year: 2019, domestic: 100, foreign: 100 });
    expect(Math.round(kerala.domesticIndexLatest)).toBe(121);
    expect(Math.round(kerala.foreignIndexLatest)).toBe(62);
    expect(kerala.domesticFirstAboveBase).toBe(2022);
  });

  it("sorts districts by domestic visits, Kasaragod last", () => {
    expect(kerala.districts[0].name).toBe("Ernakulam");
    expect(kerala.lowestDomestic.name).toBe("Kasaragod");
    expect(kerala.districtCount).toBe(14);
  });
});

describe("Kannur rainfall", () => {
  it("derives the monsoon and dry-season shares", () => {
    expect(rain.total).toBe(2410);
    expect(rain.monsoon).toBe(1742);
    expect(rainText.monsoonShare).toBe("72%");
    expect(rain.dry).toBe(49);
    expect(rainText.dryShare).toBe("2%");
  });

  it("orders months June to May with season status", () => {
    expect(rain.months.map((m) => m.month)).toEqual(JUNE_TO_MAY);
    expect(rain.months.filter((m) => m.status === "edge").map((m) => m.month)).toEqual(["Oct", "May"]);
    expect(rain.max).toMatchObject({ month: "Jun", mm: 615 });
    expect(rain.min).toMatchObject({ month: "Feb", mm: 4 });
    // Labelled for what it is: modelled averages, never presented as IMD station data.
    expect(kannurRainfall.source).toMatch(/^Modelled climate averages/);
    expect(kannurRainfall.note).toMatch(/not a weather-station record/);
    expect(kannurRainfall.todo).toBeUndefined();
  });

  it("marks January to April as the busiest season", () => {
    expect(seasonIntensity.filter((m) => m.level === 4).map((m) => m.month)).toEqual(["Jan", "Feb", "Mar", "Apr"]);
  });
});

describe("Theyyam season", () => {
  it("cites Kerala Tourism, with a retrieval date and no outstanding todo", () => {
    expect(theyyamSeason.source).toMatch(/^Kerala Tourism/);
    expect(theyyamSeason.url).toContain("keralatourism.org");
    expect(theyyamSeason.retrieved).toBe("2026-10-18");
    expect(theyyamSeason.todo).toBeUndefined();
    expect(theyyamSeason.also_cited?.[0].url).toContain("keralatourism.org");
  });

  it("states the forms figure as about 400, as Kerala Tourism does, not the old 450+ from a tour operator", () => {
    expect(theyyamSeason.forms_performed).toBe("About 400");
    expect(JSON.stringify(theyyamSeason)).not.toContain("450");
    expect(theyyamSeason.source).not.toMatch(/Tyndis/i); // the tour operator is no longer the cited source
  });
});

describe("Open data todos", () => {
  it("no data file waits on an editor any more", () => {
    const withTodo = readdirSync("src/data")
      .filter((f) => f.endsWith(".json"))
      .filter((f) => JSON.parse(readFileSync(`src/data/${f}`, "utf8")).todo);
    expect(withTodo).toEqual([]);
  });
});

describe("When to go grid", () => {
  it("has twelve ratings per destination", () => {
    for (const [k, row] of Object.entries(whenToGo.rows)) expect(row, k).toHaveLength(12);
    expect(Object.keys(whenToGo.rows)).toHaveLength(11);
  });

  it("rates Coorg as hard from June to August, the heavy monsoon months", () => {
    const i = (m: string) => whenToGo.months.indexOf(m as (typeof whenToGo.months)[number]);
    for (const m of ["Jun", "Jul", "Aug"]) expect(whenToGo.rows.coorg[i(m)], m).toBe("hard");
  });

  it("is dated, sourced and says it is editorial judgement, not measured data", () => {
    expect(whenToGo.retrieved).toBe("2026-10-18");
    expect(whenToGo.source).toMatch(/editorial judgement/);
    expect(whenToGo.note).toMatch(/not measured data/);
    expect(whenToGo.note).not.toMatch(/Vietnam/); // there is no Vietnam grid on the site
  });
});

describe("Inner Journeys evidence file", () => {
  it("every block carries its own source, link and retrieval date", () => {
    for (const [k, block] of Object.entries(innerJourneys)) {
      if (block && typeof block === "object" && !Array.isArray(block)) {
        const b = block as Record<string, unknown>;
        expect(b.source, k).toBeTypeOf("string");
        expect(b.url, k).toMatch(/^https:\/\//);
        expect(b.retrieved, k).toBeTypeOf("string");
      }
    }
  });

  it("rejects a block that has lost its source", () => {
    const { source: _drop, ...rest } = innerJourneysRaw.meditation_review;
    expect(() => innerJourneysSchema.parse({ ...innerJourneysRaw, meditation_review: rest })).toThrow();
  });

  it("quotes the meditation meta-analysis as published", () => {
    expect(ijText.trials).toBe("47");
    expect(ijText.participants).toBe("3,515");
    expect(ijText.anxietyEffect).toBe("0.38");
    expect(ijText.depressionEffect).toBe("0.30");
    expect(ijText.painEffect).toBe("0.33");
  });

  it("derives the wellness tourism shares and multiples", () => {
    expect(ijText.domesticShare).toBe("88%");
    expect(ijText.inboundShare).toBe("12%");
    expect(ijText.spendMultiple).toBe("2.6 times");
    // The Institute rounds each component, so the parts differ from the total by under a million trips.
    expect(Math.abs(ij.wellness.domestic_trips_million + ij.wellness.inbound_trips_million - ij.wellness.trips_million)).toBeLessThan(1);
  });

  it("derives the Rajpath record margin", () => {
    expect(ijText.recordMargin).toBe("20%");
  });

  it("states the mental health survey prevalence to one decimal place", () => {
    expect(ijText.mentalPrevalence).toBe("10.6%");
    expect(ijText.treatmentGap).toBe("70 to 92 per cent");
  });
});

describe("Varanasi tourism and Dev Deepawali", () => {
  it("domestic and foreign visits add up to the 2024 total", () => {
    expect(varanasiTourism.domestic_2024 + varanasi.foreignLast.visits).toBe(varanasiTourism.total_2024);
    expect(varanasi.foreignLast).toEqual({ year: 2024, visits: 309_932 });
  });

  it("derives the multiples quoted in the data story", () => {
    expect(varanasiText.foreignMultiple).toBe("121×");
    expect(varanasiText.domesticMultiple).toBe("36×");
    expect(varanasiText.total2024Crore).toBe("11 crore");
    expect(varanasiText.perDayLakh).toBe("3 lakh");
  });

  it("orders lamp counts by year and keeps the range", () => {
    expect(varanasi.lamps.map((l) => l.year)).toEqual([2023, 2024, 2025]);
    expect(varanasiText.lampsRange).toBe("17 lakh to 25 lakh");
    expect(lakh(2_100_000)).toBe("21 lakh");
  });

  it("works out the weekday and the spread of the festival dates", () => {
    const d2026 = varanasi.dates.find((d) => d.year === 2026)!;
    expect(d2026).toMatchObject({ weekday: "Tuesday", day: 24, expected: true });
    expect(varanasi.spreadDays).toBe(25);
    expect(varanasi.dates.every((d) => d.month === 11)).toBe(true);
  });

  it("rejects a Varanasi file that has lost its foreign series", () => {
    const { foreign: _drop, ...rest } = varanasiRaw;
    expect(() => varanasiTourismSchema.parse(rest)).toThrow();
  });
});
