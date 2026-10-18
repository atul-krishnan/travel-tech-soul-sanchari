// One-off migration from the previous Next.js content file to Astro content
// collections (already run; kept as a record). To run it again:
//   git show 44fec7f:src/lib/content.ts > scripts/migrate/legacy-content.ts
//   node --experimental-strip-types scripts/migrate/migrate.mts
// It only writes files that do not exist yet, so hand edits are never lost.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import * as legacy from "./legacy-content.ts";

const SECTION: Record<string, string> = {
  "india-travel": "india",
  "international-travel": "international",
  "culture-history": "culture",
  "road-trips": "road-trips",
  videos: "videos",
};
// The old "Travel guides" category is folded into the new sections.
const TRAVEL_GUIDES: Record<string, string> = {
  "travel-guide-template-indian-destinations": "india",
  "first-international-trip-planning-india": "international",
  "shillong-khasi-hills-first-timer-guide": "india",
  "kathmandu-valley-3-days-guide": "international",
};

// Taglines and regions from the approved Destinations board; others fall
// back to the destination's existing highlights.
const BOARD: Record<string, { region: string; tagline?: string; season?: string; order?: number }> = {
  kerala: { region: "south", tagline: "Theyyam season · Temple towns · Backwaters", season: "kerala", order: 1 },
  spiti: { region: "north", tagline: "High passes · Acclimatisation", season: "spiti", order: 2 },
  rajasthan: { region: "north", tagline: "Forts · Stepwells · Crafts", season: "rajasthan", order: 3 },
  ladakh: { region: "north", tagline: "Passes · Monasteries · Road trips", season: "ladakh", order: 4 },
  kashmir: { region: "north", tagline: "Dal Lake · Gulmarg · Sonamarg", season: "kashmir", order: 5 },
  goa: { region: "west", tagline: "Coast roads · Old Goa · Slow beaches", season: "goa", order: 6 },
  meghalaya: { region: "east-northeast", tagline: "Living roots · Rain · Caves", season: "meghalaya", order: 7 },
  thailand: { region: "international", tagline: "A first trip abroad", season: "thailand", order: 8 },
  coorg: { region: "south", tagline: "Coffee country in monsoon", season: "coorg", order: 9 },
  vietnam: { region: "international", tagline: "North to south, by region", order: 10 },
  bali: { region: "international", tagline: "Beyond the beach clubs", season: "bali", order: 11 },
  nepal: { region: "international", tagline: "Trails, valleys and towns", season: "nepal", order: 12 },
  mahabaleshwar: { region: "west" },
  maharashtra: { region: "west" },
  "first-international-trips": { region: "international" },
  manali: { region: "north" },
  "northeast-india": { region: "east-northeast" },
  uttarakhand: { region: "north" },
  "sri-lanka": { region: "international" },
  singapore: { region: "international" },
  dubai: { region: "international" },
};

// Short labels for teasers, taken from the boards where they exist.
const SHORT: Record<string, string> = {
  "mahabaleshwar-in-monsoon": "Mahabaleshwar in Monsoon",
  "maharashtra-road-trips-for-weekends": "Maharashtra long weekends: ghats, forts and coast",
  "kashmir-summer-guide-dal-lake-gulmarg": "Kashmir in summer: Dal Lake, Gulmarg and the drive to Sonamarg",
  "indian-cultural-travel-without-tokenism": "Indian cultural travel, without the tokenism",
};

const img = (p: string) => `../../assets/images/${p.replace(/^\/images\//, "")}`;
const yaml = (v: string) => JSON.stringify(v);
const mdx = (s: string) => s.replace(/[{}<>]/g, (c) => ({ "{": "&#123;", "}": "&#125;", "<": "&lt;", ">": "&gt;" })[c]!);
const minutes = (s: string) => Number.parseInt(s, 10);

function write(path: string, body: string) {
  if (existsSync(path)) {
    console.log(`skip ${path} (exists)`);
    return;
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, body);
  console.log(`wrote ${path}`);
}

for (const a of legacy.articles) {
  const section = SECTION[a.category] ?? TRAVEL_GUIDES[a.slug];
  if (!section) throw new Error(`No section for ${a.slug}`);
  const snap = legacy.articlePlanningSnapshots[a.slug];
  const glance: { label: string; value: string }[] = [];
  if (snap) {
    glance.push(
      { label: "Best for", value: snap.bestFor },
      { label: "Ideal duration", value: snap.idealDuration },
      { label: "Best season", value: snap.bestSeason },
      { label: "Budget", value: snap.budget },
      { label: "Getting there", value: snap.transport },
    );
  } else {
    if (a.bestSeason) glance.push({ label: "Best season", value: a.bestSeason });
  }
  if (a.difficulty) glance.push({ label: "Difficulty", value: a.difficulty });
  if (a.terrain) glance.push({ label: "Terrain", value: a.terrain });
  if (a.bestVehicle) glance.push({ label: "Best vehicle", value: a.bestVehicle });

  const fm = [
    "---",
    `title: ${yaml(a.title)}`,
    SHORT[a.slug] ? `shortTitle: ${yaml(SHORT[a.slug])}` : null,
    `dek: ${yaml(a.dek)}`,
    `section: ${section}`,
    a.destination ? `destinations: [${a.destination}]` : null,
    `published: ${a.publishedAt}`,
    a.updatedAt ? `updated: ${a.updatedAt}` : null,
    `readTime: ${minutes(a.readingTime)}`,
    "hero:",
    `  image: ${yaml(img(a.image))}`,
    `  alt: ${yaml(a.imageAlt)}`,
    "  # TODO(content): add photographer credit",
    a.featured ? "featured: true" : null,
    `tags: [${a.tags.map(yaml).join(", ")}]`,
    glance.length ? "glance:" : null,
    ...glance.flatMap((g) => [`  - label: ${yaml(g.label)}`, `    value: ${yaml(g.value)}`]),
    a.faqs?.length ? "faqs:" : null,
    ...(a.faqs ?? []).flatMap((f) => [`  - question: ${yaml(f.question)}`, `    answer: ${yaml(f.answer)}`]),
    "---",
  ].filter((l) => l !== null);

  const body: string[] = [];
  for (const s of a.sections) {
    body.push(`## ${mdx(s.heading)}`, "", ...s.body.flatMap((p) => [mdx(p), ""]));
  }
  if (a.route) {
    body.push(`## ${mdx(a.route.title.replace(/ map$/i, ""))}`, "", "Stops on the way:", "");
    body.push(...a.route.stops.map((s) => `- ${mdx(s)}`), "", "Before you go:", "");
    body.push(...a.route.warnings.map((w) => `- ${mdx(w)}`), "");
  }
  if (snap) {
    body.push("## Before you decide", "", mdx(snap.decision), "");
    if (snap.avoidIf) body.push(`**Skip it if:** ${mdx(snap.avoidIf)}`, "");
    if (snap.nextSteps?.length) body.push(...snap.nextSteps.map((s) => `- ${mdx(s)}`), "");
  }
  write(`src/content/stories/${a.slug}.mdx`, `${fm.join("\n")}\n\n${body.join("\n").trimEnd()}\n`);
}

for (const d of legacy.destinations) {
  const b = BOARD[d.slug];
  if (!b) throw new Error(`No region for ${d.slug}`);
  const fm = [
    "---",
    `name: ${yaml(d.title)}`,
    `region: ${b.region}`,
    `tagline: ${yaml(b.tagline ?? d.highlights.slice(0, 3).join(" · "))}`,
    `summary: ${yaml(d.description)}`,
    "hero:",
    `  image: ${yaml(img(d.image))}`,
    `  alt: ${yaml(d.imageAlt)}`,
    "  # TODO(content): add photographer credit",
    b.season ? `season: ${b.season}` : null,
    b.order ? `order: ${b.order}` : null,
    d.bestTime ? `bestTime: ${yaml(d.bestTime)}` : null,
    d.howToReach ? `howToReach: ${yaml(d.howToReach)}` : null,
    d.gettingAround ? `gettingAround: ${yaml(d.gettingAround)}` : null,
    d.budget ? `budget: ${yaml(d.budget)}` : null,
    `highlights: [${d.highlights.map(yaml).join(", ")}]`,
    "---",
  ].filter((l) => l !== null);
  const body = d.itinerary?.length
    ? ["## A short itinerary", "", ...d.itinerary.map((i) => `- **${mdx(i.day)}:** ${mdx(i.detail)}`), ""]
    : [];
  write(`src/content/destinations/${d.slug}.md`, `${fm.join("\n")}\n\n${body.join("\n")}`);
}

// Card copy for the resources shown on the Resources board.
const RESOURCE_BOARD: Record<string, { type: string; format: string; description: string; gated: boolean; order: number }> = {
  "monsoon-packing-checklist": { type: "checklist", format: "PDF", description: "What stays dry, what dries fast, what to leave at home.", gated: true, order: 1 },
  "first-international-trip-document-checklist": { type: "checklist", format: "PDF", description: "Passport, visas, insurance and copies, in the order you need them.", gated: true, order: 2 },
  "weekend-road-trip-budget-sheet": { type: "sheet", format: "Spreadsheet", description: "Fuel, tolls, stays and food in one place, split per person.", gated: true, order: 3 },
  "fort-visit-etiquette-guide": { type: "guide", format: "Web guide", description: "", gated: false, order: 20 },
  "kerala-temple-etiquette-guide": { type: "guide", format: "Web guide", description: "", gated: false, order: 21 },
  "northeast-permits-and-ilp-guide": { type: "checklist", format: "Web guide", description: "", gated: false, order: 22 },
};

for (const r of legacy.resourceGuides) {
  const b = RESOURCE_BOARD[r.slug];
  const fm = [
    "---",
    `title: ${yaml(r.title)}`,
    `type: ${b.type}`,
    `format: ${yaml(b.format)}`,
    `description: ${yaml(b.description || r.deck)}`,
    b.gated ? "# TODO(content): add the downloadable file under public/files and set `file`" : null,
    `gated: ${b.gated}`,
    `order: ${b.order}`,
    `updated: ${r.updatedAt}`,
    r.relatedArticleSlugs.length ? `relatedStories: [${r.relatedArticleSlugs.join(", ")}]` : null,
    "---",
  ].filter((l) => l !== null);
  const body = [
    mdx(r.deck),
    "",
    `**Best for:** ${mdx(r.bestFor)}`,
    "",
    `**When to use it:** ${mdx(r.timeToUse)}`,
    "",
    ...r.sections.flatMap((s) => [`## ${mdx(s.heading)}`, "", ...s.items.map((i) => `- ${mdx(i)}`), ""]),
  ];
  write(`src/content/resources/${r.slug}.md`, `${fm.join("\n")}\n\n${body.join("\n")}`);
}
