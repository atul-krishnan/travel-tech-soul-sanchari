// Server-side definitions for every form on the site: what is collected,
// how it is validated, and where it goes. Option lists here are also used to
// render the forms, so labels stay in one place.
import { z } from "astro/zod";

export const INTERESTS = {
  kerala: "Kerala and Theyyam",
  himalaya: "Himalaya and road trips",
  culture: "Culture and history",
  international: "International",
} as const;

export const VISIT_WINDOWS = {
  "nov-dec": "Nov to Dec",
  "jan-feb": "Jan to Feb",
  "mar-apr": "Mar to Apr",
  may: "May",
  "not-sure": "Not sure yet",
} as const;

export const VISITORS_WELCOME = { yes: "Yes", ask: "Ask the committee first", no: "No, devotees only" } as const;

/** Pages unlocked with an email on the page itself (the /theyyam DM guide). */
export const GUIDES = ["theyyam"] as const;

export const RESOURCE_FORMATS = {
  checklist: "Checklist (PDF)",
  sheet: "Spreadsheet",
  guide: "Printable guide",
  "not-sure": "Not sure",
} as const;

export const SUGGEST_REGIONS = {
  "india-north": "India: North",
  "india-south": "India: South",
  "india-west": "India: West",
  "india-east-northeast": "India: East and Northeast",
  "india-central": "India: Central",
  international: "International",
} as const;

export const CONTACT_TOPICS = {
  "story-idea": "A story idea",
  correction: "A correction",
  collaboration: "Collaboration",
  other: "Something else",
} as const;

export const COLLAB_INTERESTS = {
  "sponsored-story": "Sponsored story",
  "stay-feature": "Stay or experience feature",
  "destination-campaign": "Destination campaign",
  other: "Something else",
} as const;

export const COLLAB_TIMING = {
  "this-season": "This season",
  "three-months": "In the next three months",
  "later-this-year": "Later this year",
  "not-sure": "Not sure yet",
} as const;

const keys = <T extends Record<string, string>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
const text = (max: number, msg = "Please fill this in.") => z.string().trim().min(1, msg).max(max, `Please keep this under ${max} characters.`);
const optionalText = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters.`).optional().default("");
const email = z.string().trim().min(1, "Please enter your email address.").max(254).pipe(z.email("Please enter a valid email address, like you@example.com."));
const optionalEmail = z.union([z.literal(""), email]).optional().default("");
const yes = (msg: string) => z.union([z.literal("on"), z.literal("true"), z.literal(true)], { error: msg });
const checkbox = z.union([z.literal("on"), z.literal("true"), z.literal(true)]).optional().transform((v) => Boolean(v));
const choice = <T extends Record<string, string>>(o: T, msg: string) => z.enum(keys(o), { error: msg });
const many = <T extends Record<string, string>>(o: T) =>
  z.preprocess((v) => (v == null || v === "" ? [] : Array.isArray(v) ? v : [v]), z.array(z.enum(keys(o))).max(Object.keys(o).length));
const path = z.string().trim().max(300).regex(/^\/[^\s]*$/).optional().default("/");

export const forms = {
  newsletter: {
    label: "Sanchari Letter sign-up",
    action: "subscribe",
    schema: z.object({ email, interests: many(INTERESTS), page: path }),
  },
  "season-calendar": {
    label: "Theyyam season calendar",
    action: "subscribe",
    schema: z.object({
      email,
      window: choice(VISIT_WINDOWS, "Please choose when you hope to visit."),
      consent: yes("Please tick the box so we can write to you."),
      page: path,
    }),
  },
  kavu: {
    label: "Kavu or committee date (held for review)",
    action: "editor",
    schema: z.object({
      kavu: text(160, "Please tell us the kavu or shrine name."),
      village: text(160, "Please add the village and district."),
      dates: text(200, "Please add the date or dates."),
      visitors: choice(VISITORS_WELCOME, "Please tell us whether visitors are welcome."),
      contact: text(200, "Please add an email or phone number we can confirm with."),
      permission: yes("Please confirm you are part of the committee or have its permission."),
      page: path,
    }),
  },
  "resource-gate": {
    label: "Resource download",
    action: "resource",
    schema: z.object({
      email,
      resource: z.string().trim().regex(/^[a-z0-9-]{1,80}$/, "Unknown resource."),
      letter: checkbox,
      page: path,
    }),
  },
  "prompt-unlock": {
    label: "Prompt unlock",
    action: "unlock",
    schema: z.object({
      email,
      prompt: z.string().trim().regex(/^[a-z0-9-]{1,80}$/, "Unknown prompt."),
      page: path,
    }),
  },
  "guide-unlock": {
    label: "Guide unlock",
    action: "unlock",
    schema: z.object({
      email,
      guide: z.enum(GUIDES, { error: "Unknown guide." }),
      page: path,
    }),
  },
  "resource-request": {
    label: "Resource request",
    action: "editor",
    schema: z.object({
      what: text(500, "Please tell us what you are planning."),
      format: choice(RESOURCE_FORMATS, "Please choose a format.").optional(),
      email: optionalEmail,
      page: path,
    }),
  },
  "suggest-place": {
    label: "Place suggestion",
    action: "editor",
    schema: z.object({
      place: text(200, "Please name the place or topic."),
      region: choice(SUGGEST_REGIONS, "Please choose a region.").optional(),
      why: optionalText(2000),
      email: optionalEmail,
      page: path,
    }),
  },
  contact: {
    label: "Message to the editor",
    action: "editor",
    schema: z.object({
      name: text(120, "Please tell us your name."),
      email,
      topic: choice(CONTACT_TOPICS, "Please choose a topic.").optional(),
      message: text(5000, "Please write your message."),
      page: path,
    }),
  },
  correction: {
    label: "Correction",
    action: "editor",
    schema: z.object({
      story: text(300, "Please tell us which story."),
      change: text(5000, "Please tell us what should change and your source."),
      email: optionalEmail,
      storyUrl: path,
      page: path,
    }),
  },
  collaboration: {
    label: "Collaboration enquiry",
    action: "editor",
    schema: z.object({
      name: text(120, "Please tell us your name."),
      organisation: text(160, "Please tell us your organisation."),
      email,
      website: z.union([z.literal(""), z.string().trim().pipe(z.url({ protocol: /^https?$/, error: "Please enter a full web address, starting with https://" }))]).optional().default(""),
      interest: choice(COLLAB_INTERESTS, "Please choose what you are interested in."),
      place: optionalText(200),
      timing: choice(COLLAB_TIMING, "Please choose a timing.").optional(),
      message: text(5000, "Please tell us about the story or the place."),
      consent: yes("Please confirm you understand how paid work is handled."),
      page: path,
    }),
  },
} as const;

export type FormName = keyof typeof forms;
export const isFormName = (s: string): s is FormName => Object.hasOwn(forms, s);

/** Names of the spam-protection fields added to every form. */
export const HONEYPOT = "company_url";
export const STARTED = "_started";
