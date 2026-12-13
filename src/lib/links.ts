// Content and helpers for /links, the Instagram bio page for @soul.sanchari and
// @vervtravel. Edit this file to add a date, a guide or a reel tile.
//
// Trip facts come from the VERV site (src/content/trips.ts, PR 10) and the
// founder's decisions of 11 and 13 Dec 2026. Never name a host or guide here:
// the copy says "someone local" or "a certified forest therapy guide".
// Nothing on this page imports astro:content, so the page script can reuse it.
import { whatsAppLink } from "./theyyam-enquiry";

export interface TripDate {
  /** e.g. "15 – 17 Jan" */
  label: string;
  /** e.g. "Fri to Sun" or "Andalur Kavu edition, 3 nights" */
  note: string;
  /** Last day to ask, YYYY-MM-DD. After it the date hides itself. */
  bookBy: string;
}

export interface TripCard {
  id: "theyyam" | "forest";
  /** First word of the WhatsApp message, so enquiries sort themselves. */
  keyword: string;
  eyebrow: string;
  title: string;
  pill: string;
  summary: string;
  facts: string[];
  dates: TripDate[];
  /** Extra line under the dates. */
  datesNote?: string;
  /** What the WhatsApp message asks about. */
  asking: string;
  /** The question left for the guest to fill in. */
  blank: string;
  plan: { title: string; items: { head: string; body: string }[] };
  included: string[];
  notIncluded?: string[];
  goodToKnow: string[];
  photoNote?: string;
}

export const trips: TripCard[] = [
  {
    id: "theyyam",
    keyword: "THEYYAM",
    eyebrow: "Group weekends or private trips",
    title: "Theyyam weekends in Kannur",
    pill: "Jan – Feb 2027 · Kannur",
    summary:
      "Be at a village shrine on the night the deity comes. A small group, someone local beside you to explain it, Malabar food and a slow morning on the coast.",
    facts: ["2 or 3 nights", "Up to 12 people", "Price on request"],
    dates: [
      { label: "15 – 17 Jan", note: "Fri to Sun", bookBy: "2026-12-31" },
      { label: "5 – 7 Feb", note: "Fri to Sun", bookBy: "2027-01-22" },
      { label: "12 – 15 Feb", note: "Andalur Kavu edition, 3 nights", bookBy: "2027-01-29" },
    ],
    datesNote: "Or a private trip for your own people, on your dates.",
    asking: "the Theyyam weekends in Kannur",
    blank: "Dates I'm thinking of: ___\nNumber of people: ___",
    plan: {
      title: "How a weekend goes",
      items: [
        { head: "Arrive", body: "Tea with the group, a Malabar dinner, and a talk on what you'll see and how to watch with respect." },
        { head: "The coast, then Theyyam", body: "A morning by the sea, lunch at a local home and a long rest. At night, your first Theyyam at a village shrine." },
        { head: "Goodbyes", body: "Breakfast, a last walk if you like, and a drop at the airport or station." },
      ],
    },
    included: [
      "A stay chosen by Verv",
      "Someone local at the shrine to explain what is happening, and a Verv trip lead",
      "Local transport during the trip",
      "Home-cooked meals as planned",
    ],
    notIncluded: ["Travel to and from Kannur", "Travel insurance", "Personal shopping"],
    goodToKnow: [
      "Each date follows the published temple calendar. About two weeks before you travel, we confirm which shrines the group will go to.",
      "Theyyam is worship, not a show. It starts when the shrine is ready, often late at night or before dawn.",
      "The 3-night edition adds a day in a Malabar kitchen and a second Theyyam at a different shrine.",
    ],
  },
  {
    id: "forest",
    keyword: "FOREST",
    eyebrow: "One night, 8 people",
    title: "A forest weekend in Wayanad",
    pill: "Sat 23 – Sun 24 Jan · Wayanad",
    summary:
      "One slow night among the trees. Guided forest bathing with a certified forest therapy guide, yoga and meditation, phones optional.",
    facts: ["1 night", "8 people", "Details and price on WhatsApp"],
    dates: [{ label: "23 – 24 Jan", note: "Sat to Sun", bookBy: "2027-01-12" }],
    asking: "the forest weekend in Wayanad on 23 – 24 Jan",
    blank: "Number of people: ___",
    plan: {
      title: "What forest bathing is",
      items: [
        {
          head: "A slow guided walk",
          body: "Forest bathing, or shinrin-yoku, is not a trek. You go a short way and pay quiet attention to the forest, with a guide setting the pace.",
        },
        { head: "Around it", body: "Yoga and meditation with the group, simple vegetarian meals and time to do nothing much." },
      ],
    },
    included: [
      "Guided forest bathing, yoga and meditation",
      "A room shared by two guests",
      "Vegetarian meals",
      "A journal to take home",
    ],
    goodToKnow: [
      "Rooms are shared by two. If you come alone, you share with another guest.",
      "Rain, mist and wildlife can change the plan on the day, and forest ground can be wet and uneven.",
      "Tell us before you book if you are pregnant, have a health condition or need help with walking.",
    ],
    photoNote: "The photo shows Wayanad, not the stay.",
  },
];

/** Free reading on Soul Sanchari. Images are imported on the page. */
export const guides = [
  {
    key: "calendar",
    title: "Theyyam calendar",
    body: "Festival dates in Kannur and Kasaragod, with shrine locations and sources.",
    href: "/theyyam-calendar",
  },
  {
    key: "respect",
    title: "How to watch a Theyyam with respect",
    body: "A field guide: what to wear, where to stand and what not to do.",
    href: "/blog/how-to-watch-a-theyyam-with-respect",
  },
  {
    key: "biryani",
    title: "Thalassery biryani, and where to eat it",
    body: "Why Kerala's most famous biryani skips basmati.",
    href: "/blog/thalassery-biryani-guide",
  },
] as const;

/**
 * One tile per recent reel, newest first. `code` matches the reel's file name and
 * travels into the WhatsApp message, so we know which reel brought an enquiry.
 * Remove a tile about four weeks after its reel goes out.
 */
export const reels = [
  { code: "fire", title: "Why he falls into the fire", href: "#theyyam", image: "fire" },
  { code: "god", title: "The night a man becomes a god", href: "#theyyam", image: "god" },
  { code: "rules", title: "5 things not to do at a Theyyam", href: "/blog/how-to-watch-a-theyyam-with-respect", image: "rules" },
  { code: "biryani", title: "The biryani that refuses basmati", href: "/blog/thalassery-biryani-guide", image: "biryani" },
] as const;

/** Accounts whose bio links here, by the utm_campaign each bio carries. */
const ACCOUNTS: Record<string, string> = { soul_sanchari: "soul.sanchari", vervtravel: "vervtravel" };

/** A reel code from the URL, made safe to put in a message: lowercase, letters, digits and dashes. */
export function cleanCode(raw: string | null | undefined): string | undefined {
  const code = (raw ?? "").toLowerCase().trim().replace(/[^a-z0-9-]/g, "").slice(0, 24);
  return code || undefined;
}

/** Where a visit came from: the reel code (?r= or utm_content) and the account (utm_campaign). */
export function visitRef(params: URLSearchParams): string {
  const code = cleanCode(params.get("r")) ?? cleanCode(params.get("utm_content")) ?? "bio";
  const account = ACCOUNTS[params.get("utm_campaign") ?? ""];
  return account ? `${code} / ${account}` : code;
}

export function tripMessage(trip: TripCard, ref = "bio") {
  return `${trip.keyword}. Hi VERV team, I'd like to ask about ${trip.asking}.\n\n${trip.blank}\n\n(ref: ${ref})`;
}

export function tripWhatsApp(trip: TripCard, ref = "bio") {
  return whatsAppLink(tripMessage(trip, ref));
}

/** Dates still open to ask about on `today` (YYYY-MM-DD). */
export function openDates(trip: TripCard, today: string) {
  return trip.dates.filter((d) => d.bookBy >= today);
}
