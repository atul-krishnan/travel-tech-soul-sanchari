// Data layer. Every figure on the site comes from a file in src/data/ that
// carries `source`, `url` and `retrieved`. Derived figures are computed here
// at build time; never hard-code them in pages or stories.
import { z } from "astro/zod";
import keralaTourismRaw from "@/data/kerala-tourism.json";
import kannurRainfallRaw from "@/data/kannur-rainfall.json";
import theyyamSeasonRaw from "@/data/theyyam-season.json";
import whenToGoRaw from "@/data/when-to-go.json";
import { compact, int, millions, pct } from "./format";

const sourced = {
  source: z.string().min(1),
  url: z.url(),
  retrieved: z.string().min(1),
  todo: z.string().optional(),
  note: z.string().optional(),
  /** Further sources the figures lean on. */
  also_cited: z.array(z.object({ title: z.string(), url: z.url() })).optional(),
};

const visits = z.object({ domestic: z.number().int().nonnegative(), foreign: z.number().int().nonnegative() });

export const keralaTourismSchema = z.object({
  ...sourced,
  district_2024: z.record(z.string(), visits),
  totals_2024: visits,
  trend: z.array(visits.extend({ year: z.number().int() })).min(2),
});

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;
export type Month = (typeof MONTHS)[number];
const monthRecord = <T extends z.ZodType>(t: T) => z.object(Object.fromEntries(MONTHS.map((m) => [m, t])) as Record<Month, T>);

export const rainfallSchema = z.object({
  ...sourced,
  monthly_mm: monthRecord(z.number().nonnegative()),
  theyyam_season_status: z.object({
    "0": z.string(),
    "1": z.string(),
    "2": z.string(),
    by_month: monthRecord(z.union([z.literal(0), z.literal(1), z.literal(2)])),
  }),
});

export const theyyamSeasonSchema = z.object({
  ...sourced,
  season: z.string(),
  season_short: z.string(),
  busiest: z.string(),
  busiest_months: z.array(z.enum(MONTHS)),
  forms_performed: z.string(),
});

const rating = z.enum(["best", "fine", "hard"]);
export const whenToGoSchema = z.object({
  ...sourced,
  scale: z.object({ best: z.string(), fine: z.string(), hard: z.string() }),
  months: z.array(z.enum(MONTHS)).length(12),
  rows: z.record(z.string(), z.array(rating).length(12)),
});

export const keralaTourism = keralaTourismSchema.parse(keralaTourismRaw);
export const kannurRainfall = rainfallSchema.parse(kannurRainfallRaw);
export const theyyamSeason = theyyamSeasonSchema.parse(theyyamSeasonRaw);
export const whenToGo = whenToGoSchema.parse(whenToGoRaw);

export type SourceInfo = {
  source: string;
  url: string;
  retrieved: string;
  todo?: string;
  note?: string;
  also_cited?: { title: string; url: string }[];
};

// ---------------------------------------------------------------------------
// Kerala tourism, derived
// ---------------------------------------------------------------------------
/** Districts where most Theyyam takes place. */
export const THEYYAM_DISTRICTS = ["Kannur", "Kasaragod"] as const;

export function sumDistricts(kind: "domestic" | "foreign", data = keralaTourism) {
  return Object.values(data.district_2024).reduce((n, d) => n + d[kind], 0);
}

function deriveKerala(data = keralaTourism) {
  const d = data.district_2024;
  const t = data.totals_2024;
  const north = (kind: "domestic" | "foreign") => THEYYAM_DISTRICTS.reduce((n, k) => n + d[k][kind], 0);
  const northDomestic = north("domestic");
  const northForeign = north("foreign");
  const base = data.trend[0];
  const latest = data.trend[data.trend.length - 1];
  const index = data.trend.map((y) => ({
    year: y.year,
    domestic: (y.domestic / base.domestic) * 100,
    foreign: (y.foreign / base.foreign) * 100,
  }));
  const firstYearAbove = (kind: "domestic" | "foreign") => data.trend.find((y, i) => i > 0 && y[kind] >= base[kind])?.year;
  const districts = Object.entries(d)
    .map(([name, v]) => ({ name, ...v }))
    .sort((a, b) => b.domestic - a.domestic);
  const byForeign = [...districts].sort((a, b) => b.foreign - a.foreign);
  const lowestDomestic = districts[districts.length - 1];

  return {
    year: latest.year,
    baseYear: base.year,
    totals: t,
    districts,
    districtCount: districts.length,
    northDomestic,
    northForeign,
    northDomesticShare: northDomestic / t.domestic,
    northForeignShare: northForeign / t.foreign,
    topDomestic: districts[0],
    topForeign: byForeign[0],
    lowestDomestic,
    /** e.g. Ernakulam foreign visits / (Kannur + Kasaragod foreign visits) */
    topForeignVsNorth: byForeign[0].foreign / northForeign,
    index,
    domesticIndexLatest: index[index.length - 1].domestic,
    foreignIndexLatest: index[index.length - 1].foreign,
    domesticFirstAboveBase: firstYearAbove("domestic"),
    base,
    latest,
  };
}

export const kerala = deriveKerala();

/** Pre-formatted strings for stat tiles and story copy. */
export const keralaText = {
  northDomesticShare: pct(kerala.northDomesticShare),
  northForeignShare: pct(kerala.northForeignShare),
  northDomesticOfTotal: `${int(kerala.northDomestic)} of ${int(kerala.totals.domestic)}`,
  northForeignOfTotal: `${int(kerala.northForeign)} of ${int(kerala.totals.foreign)}`,
  topForeignVsNorthTimes: `${Math.round(kerala.topForeignVsNorth)}×`,
  topForeignVsNorthWords: `about ${Math.round(kerala.topForeignVsNorth)} times`,
  topForeignVsNorthDetail: `${int(kerala.topForeign.foreign)} vs ${int(kerala.northForeign)}`,
  domesticTotalMillions: millions(kerala.totals.domestic),
  foreignTotal: int(kerala.totals.foreign),
  domesticAboveBase: `${Math.round(kerala.domesticIndexLatest - 100)}%`,
  foreignOfBase: `${Math.round(kerala.foreignIndexLatest)}%`,
  foreignShortOfBase: `${Math.round(100 - kerala.foreignIndexLatest)}%`,
  topDomesticMillions: millions(kerala.topDomestic.domestic, 2),
  compact,
  int,
};

// ---------------------------------------------------------------------------
// Rainfall and Theyyam season, derived
// ---------------------------------------------------------------------------
/** Season order used by the rainfall chart: June to May. */
export const JUNE_TO_MAY: Month[] = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];

export type SeasonStatus = "outside" | "edge" | "in";
const statusName = { 0: "outside", 1: "edge", 2: "in" } as const;

function deriveRain(data = kannurRainfall) {
  const mm = data.monthly_mm;
  const total = MONTHS.reduce((n, m) => n + mm[m], 0);
  const sumOf = (ms: Month[]) => ms.reduce((n, m) => n + mm[m], 0);
  const monsoon = sumOf(["Jun", "Jul", "Aug", "Sep"]);
  const dry = sumOf(["Dec", "Jan", "Feb", "Mar"]);
  const months = JUNE_TO_MAY.map((m) => ({
    month: m,
    mm: mm[m],
    status: statusName[data.theyyam_season_status.by_month[m]] as SeasonStatus,
  }));
  const max = months.reduce((a, b) => (b.mm > a.mm ? b : a));
  const min = months.reduce((a, b) => (b.mm < a.mm ? b : a));
  return { total, monsoon, dry, monsoonShare: monsoon / total, dryShare: dry / total, months, max, min };
}

export const rain = deriveRain();

export const rainText = {
  monsoonShare: pct(rain.monsoonShare, 0),
  dryShare: pct(rain.dryShare, 0),
  monsoonDetail: `${int(rain.monsoon)} of about ${int(Math.round(rain.total / 10) * 10)} mm`,
  dryDetail: `About ${int(rain.dry)} mm in four months`,
  dryOfTotal: `About ${int(rain.dry)} of ${int(Math.round(rain.total / 10) * 10)} mm`,
};

/**
 * Relative intensity for the small season graphic on the home page, derived
 * from season status and the busiest months (no measured quantity).
 */
export const seasonIntensity = JUNE_TO_MAY.map((m) => {
  const status = statusName[kannurRainfall.theyyam_season_status.by_month[m]];
  const busiest = theyyamSeason.busiest_months.includes(m);
  const level = busiest ? 4 : status === "in" ? 3 : status === "edge" ? 2 : 1;
  return { month: m, status, busiest, level };
});

// ---------------------------------------------------------------------------
// Source lines
// ---------------------------------------------------------------------------
export const sources = {
  keralaTourism: keralaTourism as SourceInfo,
  rainfall: kannurRainfall as SourceInfo,
  theyyamSeason: theyyamSeason as SourceInfo,
  whenToGo: whenToGo as SourceInfo,
};
