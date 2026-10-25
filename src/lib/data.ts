// Data layer. Every figure on the site comes from a file in src/data/ that
// carries `source`, `url` and `retrieved`. Derived figures are computed here
// at build time; never hard-code them in pages or stories.
import { z } from "astro/zod";
import keralaTourismRaw from "@/data/kerala-tourism.json";
import kannurRainfallRaw from "@/data/kannur-rainfall.json";
import theyyamSeasonRaw from "@/data/theyyam-season.json";
import whenToGoRaw from "@/data/when-to-go.json";
import innerJourneysRaw from "@/data/inner-journeys.json";
import varanasiTourismRaw from "@/data/varanasi-tourism.json";
import devDeepawaliRaw from "@/data/dev-deepawali.json";
import { compact, int, lakh, millions, pct } from "./format";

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

const num = z.number().nonnegative();

export const innerJourneysSchema = z.object({
  ...sourced,
  meditation_review: z.object({
    ...sourced,
    citations_screened: z.number().int().positive(),
    trials: z.number().int().positive(),
    participants: z.number().int().positive(),
    search_through: z.string(),
    effect_sizes: z.object({
      anxiety_8_weeks: num,
      depression_8_weeks: num,
      pain: num,
      anxiety_3_to_6_months: num,
      depression_3_to_6_months: num,
    }),
  }),
  yoga_back_pain: z.object({
    ...sourced,
    update_year: z.number().int(),
    latest_search: z.string(),
    earlier_version_year: z.number().int(),
    earlier_version_trials: z.number().int().positive(),
    earlier_version_participants: z.number().int().positive(),
    earlier_version_extra_back_pain_pct: num,
  }),
  ayurveda_metals: z.object({
    ...sourced,
    products_tested: z.number().int().positive(),
    share_with_metals_pct: num,
    year: z.number().int(),
  }),
  breathing_trial: z.object({
    ...sourced,
    minutes_per_day: z.number().int().positive(),
    duration_days: z.number().int().positive(),
    registration: z.string(),
  }),
  mental_health_survey: z.object({
    ...sourced,
    states: z.number().int().positive(),
    adult_current_prevalence_pct: num,
    adult_lifetime_prevalence_pct: num,
    treatment_gap_low_pct: num,
    treatment_gap_high_pct: num,
  }),
  wellness_tourism: z.object({
    ...sourced,
    year: z.number().int(),
    trips_million: num,
    domestic_trips_million: num,
    inbound_trips_million: num,
    spend_billion_usd: num,
    spend_per_trip_international_usd: num,
    spend_per_trip_domestic_usd: num,
    projected_2024_trillion_usd: num,
    earlier: z.object({
      year: z.number().int(),
      spend_billion_usd: num,
      india_added_trips_2015_2017_million: num,
      source: z.string(),
      url: z.url(),
    }),
  }),
  yoga_day: z.object({
    ...sourced,
    un_resolution_year: z.number().int(),
    date: z.string(),
    co_sponsors_over: z.number().int(),
    first_event_year: z.number().int(),
    rajpath_participants: z.number().int().positive(),
    rajpath_nationalities: z.number().int().positive(),
    previous_record_participants: z.number().int().positive(),
    previous_record_year: z.number().int(),
    unesco_year: z.number().int(),
    unesco_url: z.url(),
  }),
  vipassana_course: z.object({
    ...sourced,
    course_days: z.number().int().positive(),
    silent_full_days: z.number().int().positive(),
    wake_bell: z.string(),
    day_ends: z.string(),
    evening_discourse: z.string(),
    meditation_hours_per_day: z.number().int().positive(),
    precepts: z.number().int().positive(),
    course_ends: z.string(),
    dhamma_giri_opened: z.number().int(),
  }),
});

export const varanasiTourismSchema = z.object({
  ...sourced,
  foreign: z.array(z.object({ year: z.number().int(), visits: z.number().int().positive() })).min(2),
  domestic_2021_approx: z.number().int().positive(),
  domestic_2024: z.number().int().positive(),
  total_2024: z.number().int().positive(),
});

export const devDeepawaliSchema = z.object({
  ...sourced,
  dates: z
    .array(z.object({ year: z.number().int(), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), expected: z.boolean().default(false) }))
    .min(2),
  lamps: z.array(
    z.object({
      year: z.number().int(),
      lamps: z.number().int().positive(),
      planned: z.number().int().positive().optional(),
      scope: z.string().min(1),
    }),
  ),
});

export const keralaTourism = keralaTourismSchema.parse(keralaTourismRaw);
export const varanasiTourism = varanasiTourismSchema.parse(varanasiTourismRaw);
export const devDeepawali = devDeepawaliSchema.parse(devDeepawaliRaw);
export const kannurRainfall = rainfallSchema.parse(kannurRainfallRaw);
export const theyyamSeason = theyyamSeasonSchema.parse(theyyamSeasonRaw);
export const whenToGo = whenToGoSchema.parse(whenToGoRaw);
export const innerJourneys = innerJourneysSchema.parse(innerJourneysRaw);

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
// Varanasi visitors and Dev Deepawali, derived
// ---------------------------------------------------------------------------
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

function deriveVaranasi(data = varanasiTourism, fest = devDeepawali) {
  const first = data.foreign[0];
  const last = data.foreign[data.foreign.length - 1];
  const daysIn2024 = 366;
  const dates = fest.dates.map((d) => {
    const [y, m, day] = d.date.split("-").map(Number);
    const weekday = WEEKDAYS[new Date(Date.UTC(y, m - 1, day)).getUTCDay()];
    return { ...d, month: m, day, weekday };
  });
  const days = dates.map((d) => d.day);
  const lamps = [...fest.lamps].sort((a, b) => a.year - b.year);
  return {
    foreignFirst: first,
    foreignLast: last,
    foreignMultiple: last.visits / first.visits,
    domesticMultiple: data.domestic_2024 / data.domestic_2021_approx,
    perDay2024: data.total_2024 / daysIn2024,
    dates,
    earliestNov: Math.min(...days),
    latestNov: Math.max(...days),
    spreadDays: Math.max(...days) - Math.min(...days),
    lamps,
    lampsMin: Math.min(...lamps.map((l) => l.lamps)),
    lampsMax: Math.max(...lamps.map((l) => l.lamps)),
  };
}

export const varanasi = deriveVaranasi();

/** Pre-formatted strings for stat tiles and story copy. */
export const varanasiText = {
  foreignMultiple: `${Math.round(varanasi.foreignMultiple)}×`,
  foreignDetail: `${int(varanasi.foreignLast.visits)} vs ${int(varanasi.foreignFirst.visits)}`,
  domesticMultiple: `${Math.round(varanasi.domesticMultiple)}×`,
  domesticDetail: `${(varanasiTourism.domestic_2024 / 10_000_000).toFixed(2)} crore vs about ${lakh(varanasiTourism.domestic_2021_approx)}`,
  total2024Crore: `${Number((varanasiTourism.total_2024 / 10_000_000).toFixed(1))} crore`,
  perDayLakh: lakh(varanasi.perDay2024),
  lampsRange: `${lakh(varanasi.lampsMin)} to ${lakh(varanasi.lampsMax)}`,
  spreadDays: String(varanasi.spreadDays),
  int,
  lakh,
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
// Inner Journeys, derived
// ---------------------------------------------------------------------------
function deriveInnerJourneys(data = innerJourneys) {
  const w = data.wellness_tourism;
  const y = data.yoga_day;
  return {
    meditation: data.meditation_review,
    wellness: {
      ...w,
      domesticShare: w.domestic_trips_million / w.trips_million,
      inboundShare: w.inbound_trips_million / w.trips_million,
      /** International spend per trip as a multiple of domestic spend per trip */
      spendMultiple: w.spend_per_trip_international_usd / w.spend_per_trip_domestic_usd,
      /** Average spend over all trips, in US dollars */
      spendPerTripAll: (w.spend_billion_usd * 1000) / w.trips_million,
    },
    yogaDay: {
      ...y,
      /** Rajpath 2015 against the previous record, as a share above it */
      recordMargin: y.rajpath_participants / y.previous_record_participants - 1,
    },
    mentalHealth: data.mental_health_survey,
    vipassana: data.vipassana_course,
  };
}

export const ij = deriveInnerJourneys();

/** Pre-formatted strings for Inner Journeys story copy. */
export const ijText = {
  trials: int(ij.meditation.trials),
  participants: int(ij.meditation.participants),
  citations: int(ij.meditation.citations_screened),
  anxietyEffect: ij.meditation.effect_sizes.anxiety_8_weeks.toFixed(2),
  depressionEffect: ij.meditation.effect_sizes.depression_8_weeks.toFixed(2),
  painEffect: ij.meditation.effect_sizes.pain.toFixed(2),
  anxietyLater: ij.meditation.effect_sizes.anxiety_3_to_6_months.toFixed(2),
  depressionLater: ij.meditation.effect_sizes.depression_3_to_6_months.toFixed(2),
  backPainTrials: int(innerJourneys.yoga_back_pain.earlier_version_trials),
  backPainParticipants: int(innerJourneys.yoga_back_pain.earlier_version_participants),
  backPainExtra: `${innerJourneys.yoga_back_pain.earlier_version_extra_back_pain_pct} per cent`,
  ayurvedaProducts: int(innerJourneys.ayurveda_metals.products_tested),
  ayurvedaMetals: `${innerJourneys.ayurveda_metals.share_with_metals_pct}%`,
  ayurvedaYear: String(innerJourneys.ayurveda_metals.year),
  breathingMinutes: String(innerJourneys.breathing_trial.minutes_per_day),
  breathingDays: String(innerJourneys.breathing_trial.duration_days),
  mentalPrevalence: `${ij.mentalHealth.adult_current_prevalence_pct.toFixed(1)}%`,
  mentalStates: String(ij.mentalHealth.states),
  treatmentGap: `${ij.mentalHealth.treatment_gap_low_pct} to ${ij.mentalHealth.treatment_gap_high_pct} per cent`,
  wellnessTrips: millions(ij.wellness.trips_million * 1_000_000),
  wellnessSpend: `$${int(ij.wellness.spend_billion_usd)} billion`,
  wellnessYear: String(ij.wellness.year),
  domesticShare: pct(ij.wellness.domesticShare, 0),
  inboundShare: pct(ij.wellness.inboundShare, 0),
  spendMultiple: `${ij.wellness.spendMultiple.toFixed(1)} times`,
  spendDomestic: `$${int(ij.wellness.spend_per_trip_domestic_usd)}`,
  spendInternational: `$${int(ij.wellness.spend_per_trip_international_usd)}`,
  spend2017: `$${int(ij.wellness.earlier.spend_billion_usd)} billion`,
  indiaAddedTrips: `${ij.wellness.earlier.india_added_trips_2015_2017_million} million`,
  rajpath: int(ij.yogaDay.rajpath_participants),
  rajpathNationalities: String(ij.yogaDay.rajpath_nationalities),
  previousRecord: int(ij.yogaDay.previous_record_participants),
  recordMargin: pct(ij.yogaDay.recordMargin, 0),
  coSponsors: `more than ${ij.yogaDay.co_sponsors_over}`,
  vipassanaDays: String(ij.vipassana.course_days),
  vipassanaSilent: String(ij.vipassana.silent_full_days),
  vipassanaHours: String(ij.vipassana.meditation_hours_per_day),
  vipassanaWake: ij.vipassana.wake_bell,
  vipassanaEnd: ij.vipassana.day_ends,
  vipassanaDiscourse: ij.vipassana.evening_discourse,
  vipassanaPrecepts: String(ij.vipassana.precepts),
  vipassanaFinish: ij.vipassana.course_ends,
  dhammaGiri: String(ij.vipassana.dhamma_giri_opened),
  int,
};

// ---------------------------------------------------------------------------
// Source lines
// ---------------------------------------------------------------------------
export const sources = {
  innerJourneys: innerJourneys as SourceInfo,
  keralaTourism: keralaTourism as SourceInfo,
  varanasiTourism: varanasiTourism as SourceInfo,
  devDeepawali: devDeepawali as SourceInfo,
  rainfall: kannurRainfall as SourceInfo,
  theyyamSeason: theyyamSeason as SourceInfo,
  whenToGo: whenToGo as SourceInfo,
};
