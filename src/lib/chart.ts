// Small geometry helpers for the static SVG charts.
export const CHART = {
  series1: "#1b8d68",
  series2: "#c2512b",
  muted: "#a8a08c",
  grid: "#e8e0cf",
  axis: "#625548",
  ink: "#22170f",
  maxThickness: 24,
  endRadius: 4,
  line: 2,
} as const;

export const linear = (d0: number, d1: number, r0: number, r1: number) => (v: number) =>
  r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

/**
 * Round ticks from 0 that stay at or below `max` (the boards end the axis on
 * the last round value and let the longest mark run past it).
 */
export function ticksUpTo(max: number, count = 4): number[] {
  const raw = max / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [5, 2.5, 2, 1].map((m) => m * mag).find((s) => s <= raw) ?? mag;
  const ticks: number[] = [];
  for (let v = 0; v <= max; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
  return ticks;
}

/** Horizontal bar from x0 to x1 with only the data end (right) rounded. */
export function hBar(x0: number, x1: number, y: number, h: number, r: number = CHART.endRadius): string {
  const w = Math.max(0, x1 - x0);
  const rr = Math.min(r, w, h / 2);
  return `M${x0},${y}H${x0 + w - rr}Q${x0 + w},${y} ${x0 + w},${y + rr}V${y + h - rr}Q${x0 + w},${y + h} ${x0 + w - rr},${y + h}H${x0}Z`;
}

/** Vertical column from baseline y0 up to y1 with only the data end (top) rounded. */
export function vBar(x: number, w: number, y0: number, y1: number, r: number = CHART.endRadius): string {
  const h = Math.max(0, y0 - y1);
  const rr = Math.min(r, h, w / 2);
  return `M${x},${y0}V${y0 - h + rr}Q${x},${y0 - h} ${x + rr},${y0 - h}H${x + w - rr}Q${x + w},${y0 - h} ${x + w},${y0 - h + rr}V${y0}Z`;
}

export const r1 = (n: number) => Math.round(n * 10) / 10;
