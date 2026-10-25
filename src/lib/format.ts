// Number formatting shared by charts, stat tiles and story copy.
const en = new Intl.NumberFormat("en-IN");
const enUS = new Intl.NumberFormat("en-US");

/** 22,246,989 (international grouping, as used in the boards) */
export const int = (n: number) => enUS.format(Math.round(n));

/** Indian grouping, e.g. 2,22,46,989 (not used in body copy yet) */
export const intIN = (n: number) => en.format(Math.round(n));

/** 4.33M, 858K: compact axis and bar labels */
export function compact(n: number, digits = 2): string {
  if (n >= 1_000_000) return `${trim((n / 1_000_000).toFixed(digits))}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(Math.round(n));
}

/** 22.2 million */
export function millions(n: number, digits = 1): string {
  return `${trim((n / 1_000_000).toFixed(digits))} million`;
}

/** 17 lakh, 2.5 lakh: Indian-style counts for lamps and crowds */
export function lakh(n: number, digits = 1): string {
  return `${trim((n / 100_000).toFixed(digits))} lakh`;
}

/** 5.1% */
export function pct(share: number, digits = 1): string {
  return `${(share * 100).toFixed(digits)}%`;
}

const trim = (s: string) => s.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
