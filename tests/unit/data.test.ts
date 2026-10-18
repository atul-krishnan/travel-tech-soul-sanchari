import { describe, expect, it } from "vitest";
import keralaRaw from "@/data/kerala-tourism.json";
import {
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
  whenToGo,
} from "@/lib/data";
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
