import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const SECTIONS = {
  india: "India",
  international: "International",
  culture: "Culture",
  "road-trips": "Road trips",
  videos: "Videos",
  "data-stories": "Data stories",
  "inner-journeys": "Inner Journeys",
} as const;
export type SectionKey = keyof typeof SECTIONS;

/** Topics inside the Inner Journeys section (stories with `section: inner-journeys`). */
export const TOPICS = {
  yoga: "Yoga",
  meditation: "Meditation",
  wellness: "Wellness",
} as const;
export type TopicKey = keyof typeof TOPICS;

export const REGIONS = {
  north: "North",
  south: "South",
  west: "West",
  "east-northeast": "East and Northeast",
  international: "International",
} as const;

const sectionKey = z.enum(Object.keys(SECTIONS) as [SectionKey, ...SectionKey[]]);

const stories = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/stories" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short label for teasers and "also featured" links */
      shortTitle: z.string().optional(),
      dek: z.string(),
      /** Search-intent <title> text (without the site name). The H1 stays `title`. */
      seoTitle: z.string().optional(),
      /** Meta description when the dek is not the best search snippet. */
      seoDescription: z.string().optional(),
      section: sectionKey,
      /** Template: standard story, field guide (data opener) or data story */
      kind: z.enum(["standard", "field-guide", "data-story"]).default("standard"),
      /** Eyebrow override, e.g. "Kerala · Field guide" */
      label: z.string().optional(),
      destinations: z.array(reference("destinations")).default([]),
      /** Inner Journeys only: which topic hub the story belongs to */
      topic: z.enum(Object.keys(TOPICS) as [TopicKey, ...TopicKey[]]).optional(),
      /** Health-adjacent stories: a short safety note shown above the body */
      healthNote: z.string().optional(),
      author: z.string().default("Atul Krishnan"),
      /** Leave out until the story has a real publication date (renders a placeholder). */
      published: z.coerce.date().optional(),
      updated: z.coerce.date().optional(),
      readTime: z.number().int().positive(),
      hero: z.object({
        image: image(),
        alt: z.string().min(1),
        caption: z.string().optional(),
        /** Optional. Shown under the image only when set. */
        credit: z.string().optional(),
        /** Optional. Where the photo came from (e.g. its Wikimedia Commons page); the credit links to it. */
        creditUrl: z.url().optional(),
      }),
      sponsored: z.boolean().default(false),
      sponsor: z.string().optional(),
      featured: z.boolean().default(false),
      tags: z.array(z.string()).default([]),
      sources: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
      corrections: z.array(z.object({ date: z.coerce.date(), note: z.string() })).default([]),
      faqs: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
      /** At-a-glance facts for the sidebar of field guides */
      glance: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      /** Data stories: feeds Dataset JSON-LD alongside `sources` */
      dataset: z
        .object({
          temporalCoverage: z.string().optional(),
          spatialCoverage: z.string().optional(),
          variables: z.array(z.string()).default([]),
        })
        .optional(),
      /** Data opener rendered between hero and body (field guides) */
      opener: z.enum(["theyyam-season"]).optional(),
      /**
       * "How we reported this" box. Fill in only what is true: whether we visited,
       * when, and whether the trip was hosted. Leave out until the editor confirms.
       */
      reporting: z
        .object({
          visited: z.boolean(),
          /** e.g. "November 2025" */
          visitedWhen: z.string().optional(),
          hosted: z.boolean().default(false),
          hostedBy: z.string().optional(),
          notes: z.string().optional(),
        })
        .optional(),
      /** Video companion posts: the published YouTube episode, embedded with a click-to-load facade. */
      video: z
        .object({
          youtubeId: z.string().regex(/^[\w-]{11}$/, "an 11-character YouTube video ID"),
          uploadDate: z.coerce.date(),
          /** ISO 8601 duration, e.g. "PT12M30S" */
          duration: z.string().regex(/^PT(\d+H)?(\d+M)?(\d+S)?$/).optional(),
        })
        .optional(),
      /** "Next" card shown beside the corrections form */
      next: z.object({ story: reference("stories"), note: z.string() }).optional(),
      draft: z.boolean().default(false),
      /** Keep the page live but out of search results and the sitemap (noindex, follow). */
      noindex: z.boolean().default(false),
    }),
});

const destinations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/destinations" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Search-intent <title> text; the H1 shows the same words, with the name set large. */
      seoTitle: z.string().optional(),
      /** Meta description when the on-page summary is too long for a search snippet. */
      seoDescription: z.string().optional(),
      region: z.enum(Object.keys(REGIONS) as [keyof typeof REGIONS, ...(keyof typeof REGIONS)[]]),
      /** "Theyyam season · Temple towns · Backwaters" */
      tagline: z.string(),
      summary: z.string(),
      hero: z.object({ image: image(), alt: z.string().min(1), credit: z.string().optional(), creditUrl: z.url().optional() }),
      /** Key into src/data/when-to-go.json, when the destination has a row */
      season: z.string().optional(),
      order: z.number().default(100),
      bestTime: z.string().optional(),
      howToReach: z.string().optional(),
      gettingAround: z.string().optional(),
      budget: z.string().optional(),
      highlights: z.array(z.string()).default([]),
    }),
});

const resources = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/resources" }),
  schema: z.object({
    title: z.string(),
    type: z.enum(["checklist", "sheet", "guide"]),
    format: z.string(),
    description: z.string(),
    /** Meta description; the short `description` stays on cards and as the dek. */
    seoDescription: z.string().optional(),
    /** Path under /public of the downloadable file, once it exists. */
    file: z.string().optional(),
    gated: z.boolean().default(true),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    preview: z.array(z.string()).default([]),
    updated: z.coerce.date().optional(),
    relatedStories: z.array(reference("stories")).default([]),
  }),
});

/**
 * Copy-and-paste AI prompts, unlocked with an email. One file per prompt; the
 * page template at /prompts/[slug] is shared. `prompt` and `tips` are gated:
 * they are never rendered into a page, only returned by /api/forms/prompt-unlock.
 */
const prompts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/prompts" }),
  schema: z.object({
    title: z.string(),
    /** Dek under the title and the line on cards. */
    description: z.string(),
    /** Search-intent <title> text (without the site name). */
    seoTitle: z.string().optional(),
    /** Meta description when `description` is not the best snippet. */
    seoDescription: z.string().optional(),
    /** Public bullets: what the reader gets after unlocking. */
    includes: z.array(z.string()).default([]),
    /** GATED. The prompt itself. Never render this into a page. */
    prompt: z.string().min(1),
    /** GATED. Short how-to tips, returned together with the prompt. */
    tips: z.array(z.string()).default([]),
    order: z.number().default(100),
    updated: z.coerce.date().optional(),
    relatedStories: z.array(reference("stories")).default([]),
    destination: reference("destinations").optional(),
  }),
});

export const collections = { stories, destinations, resources, prompts };
