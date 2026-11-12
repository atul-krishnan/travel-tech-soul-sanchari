// Shared request handling for /api/forms/[form]. Kept framework-free so it
// can be unit tested.
import { forms, HONEYPOT, STARTED, type FormName, VISIT_WINDOWS, VISITORS_WELCOME, RESOURCE_FORMATS, SUGGEST_REGIONS, CONTACT_TOPICS, COLLAB_INTERESTS, COLLAB_TIMING } from "./definitions";
import { isBot, rateLimit, clientKey } from "./spam";
import { sendMail, type Mail } from "./mail";
import { subscribe } from "./mailerlite";
import { saveLead, PROMPT_CONSENT, GUIDE_CONSENT } from "./leads";

/** The gated part of a prompt page, returned only after a valid email is entered. */
export interface UnlockedPrompt {
  slug: string;
  title: string;
  prompt: string;
  tips: string[];
}

export interface FormResult {
  status: number;
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
  retryAfter?: number;
  /** Extra payload for the page, for example the unlocked prompt. */
  data?: { prompt: UnlockedPrompt } | { guide: string };
}

export interface Deps {
  sendMail: typeof sendMail;
  subscribe: typeof subscribe;
  /** Stores a prompt-unlock sign-up (Google Sheet, or MailerLite as a fallback). */
  saveLead: typeof saveLead;
  /** Look up a resource by slug: title and absolute download or page URL. */
  findResource: (slug: string) => Promise<{ title: string; url: string } | null>;
  /** Look up the gated text of a prompt by slug. */
  findPrompt: (slug: string) => Promise<UnlockedPrompt | null>;
  site: string;
  now?: number;
}

export const SUCCESS: Record<FormName, string> = {
  newsletter: "Thank you. Check your inbox and confirm your email to start receiving the Sanchari Letter.",
  "season-calendar": "Thank you. Check your inbox to confirm, and we will write when the calendar opens.",
  kavu: "Thank you. We will check these details with the committee before anything is listed.",
  "resource-gate": "Sent. Check your inbox for the file.",
  "prompt-unlock": "Unlocked. Your prompt is on this page.",
  "guide-unlock": "Unlocked. The full guide is below.",
  "resource-request": "Thank you. If enough readers ask, it goes on the list.",
  "suggest-place": "Thank you. We read every suggestion.",
  contact: "Thank you. Your message is with the editor.",
  correction: "Thank you. The editor will check this and correct the page if needed, with a dated note.",
  collaboration: "Thank you. We reply personally, usually within a few working days.",
};

const FAILURE = "Sorry, that did not send. Please try again in a moment.";

function flatten(fd: FormData | Record<string, unknown>): Record<string, unknown> {
  if (!(fd instanceof FormData)) return fd;
  const out: Record<string, unknown> = {};
  for (const key of new Set(fd.keys())) {
    const all = fd.getAll(key).map((v) => (typeof v === "string" ? v : ""));
    out[key] = key === "interests" ? all : all[0];
  }
  return out;
}

const label = (o: Record<string, string>, k: unknown) => (typeof k === "string" && k in o ? o[k] : "Not given");

export async function handleForm(name: FormName, input: FormData | Record<string, unknown>, ip: string, deps: Deps): Promise<FormResult> {
  const raw = flatten(input);

  // Bots get a normal-looking success so they learn nothing.
  if (isBot(raw[HONEYPOT], raw[STARTED], deps.now)) return { status: 200, ok: true, message: SUCCESS[name] };

  const limited = await rateLimit(clientKey(ip, name), deps.now);
  if (!limited.ok) {
    return { status: 429, ok: false, message: "Too many tries. Please wait a few minutes and try again.", retryAfter: limited.retryAfter };
  }

  const parsed = forms[name].schema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
    return { status: 422, ok: false, message: "Please check the highlighted fields.", errors };
  }

  try {
    if (name === "prompt-unlock") return await unlock(parsed.data as Record<string, unknown>, deps);
    if (name === "guide-unlock") return await unlockGuide(parsed.data as Record<string, unknown>, deps);
    const ok = await deliver(name, parsed.data as Record<string, unknown>, deps);
    return ok ? { status: 200, ok: true, message: SUCCESS[name] } : { status: 502, ok: false, message: FAILURE };
  } catch (err) {
    console.error(`[forms] ${name} failed`, err instanceof Error ? err.message : err);
    return { status: 502, ok: false, message: FAILURE };
  }
}

/**
 * Prompt unlock: store the sign-up, then hand the prompt back for the page to
 * show. If the store is down the reader still gets the prompt (they followed our
 * call to action); the failure is logged so the lost sign-up can be noticed.
 */
async function unlock(d: Record<string, unknown>, deps: Deps): Promise<FormResult> {
  const found = await deps.findPrompt(String(d.prompt));
  if (!found) return { status: 404, ok: false, message: "Sorry, we could not find that prompt." };
  try {
    const saved = await deps.saveLead({ email: String(d.email), source: found.slug, page: String(d.page ?? "/"), consent: PROMPT_CONSENT });
    if (!saved.ok) console.error(`[forms] prompt-unlock: sign-up not stored (${saved.error})`);
  } catch (err) {
    console.error("[forms] prompt-unlock: sign-up not stored", err instanceof Error ? err.message : err);
  }
  return { status: 200, ok: true, message: SUCCESS["prompt-unlock"], data: { prompt: found } };
}

/**
 * Guide unlock (/theyyam): store the sign-up and tell the page to open the guide.
 * Like the prompt unlock, the reader still gets the guide if the store is down.
 */
async function unlockGuide(d: Record<string, unknown>, deps: Deps): Promise<FormResult> {
  const guide = String(d.guide);
  try {
    const saved = await deps.saveLead({ email: String(d.email), source: `guide:${guide}`, page: String(d.page ?? "/"), consent: GUIDE_CONSENT });
    if (!saved.ok) console.error(`[forms] guide-unlock: sign-up not stored (${saved.error})`);
  } catch (err) {
    console.error("[forms] guide-unlock: sign-up not stored", err instanceof Error ? err.message : err);
  }
  return { status: 200, ok: true, message: SUCCESS["guide-unlock"], data: { guide } };
}

async function deliver(name: FormName, d: Record<string, unknown>, deps: Deps): Promise<boolean> {
  const page = new URL(String(d.page ?? "/"), deps.site).href;
  const editor = (subject: string, lines: [string, unknown][], extra: Partial<Mail> = {}) =>
    deps.sendMail({
      to: "editor",
      subject,
      text: [...lines.map(([k, v]) => `${k}: ${v === "" || v == null ? "Not given" : v}`), "", `Sent from: ${page}`].join("\n"),
      tags: [{ name: "form", value: name }],
      ...extra,
    });

  switch (name) {
    case "newsletter": {
      const interests = (d.interests as string[]) ?? [];
      return (await deps.subscribe({ email: String(d.email), groups: ["letter", ...interests], fields: { signup_source: String(d.page) } })).ok;
    }
    case "season-calendar":
      return (
        await deps.subscribe({
          email: String(d.email),
          groups: ["season-calendar"],
          fields: { visit_window: label(VISIT_WINDOWS, d.window), signup_source: String(d.page) },
        })
      ).ok;
    case "kavu":
      return (
        await editor(
          `[Held for review] Kavu date: ${d.kavu}`,
          [
            ["Status", "HELD FOR REVIEW. Confirm with the committee before listing. Never auto-published."],
            ["Kavu or shrine", d.kavu],
            ["Village and district", d.village],
            ["Dates", d.dates],
            ["Visitors welcome", label(VISITORS_WELCOME, d.visitors)],
            ["Contact to confirm", d.contact],
            ["Committee permission confirmed", "Yes"],
          ],
          { tags: [{ name: "form", value: "kavu" }, { name: "status", value: "held-for-review" }] },
        )
      ).ok;
    case "resource-gate": {
      const resource = await deps.findResource(String(d.resource));
      if (!resource) return false;
      const sent = await deps.sendMail({
        to: String(d.email),
        subject: `Your Soul Sanchari ${resource.title}`,
        text: [
          `Here is the ${resource.title} you asked for:`,
          resource.url,
          "",
          "We sent this one email because you asked for the file. You will not hear from us again unless you also joined the Sanchari Letter.",
          "",
          "Soul Sanchari, run by Nirveya Ventures LLP",
        ].join("\n"),
        tags: [{ name: "form", value: "resource-gate" }],
      });
      if (!sent.ok) return false;
      if (d.letter) {
        await deps.subscribe({ email: String(d.email), groups: ["letter", "resources"], fields: { signup_source: String(d.page) } });
      }
      return true;
    }
    case "prompt-unlock":
    case "guide-unlock":
      return false; // handled by unlock() / unlockGuide() above, never reaches here
    case "resource-request":
      return (await editor(`Resource request: ${String(d.what).slice(0, 60)}`, [["Planning", d.what], ["Preferred format", label(RESOURCE_FORMATS, d.format)], ["Reply to", d.email]], { replyTo: (d.email as string) || undefined })).ok;
    case "suggest-place":
      return (await editor(`Place suggestion: ${d.place}`, [["Place or topic", d.place], ["Region", label(SUGGEST_REGIONS, d.region)], ["Why", d.why], ["Reply to", d.email]], { replyTo: (d.email as string) || undefined })).ok;
    case "contact":
      return (await editor(`Message: ${label(CONTACT_TOPICS, d.topic)} from ${d.name}`, [["Name", d.name], ["Email", d.email], ["Topic", label(CONTACT_TOPICS, d.topic)], ["Message", d.message]], { replyTo: String(d.email) })).ok;
    case "correction": {
      const storyUrl = new URL(String(d.storyUrl ?? d.page), deps.site).href;
      return (
        await editor(
          `[Correction] ${d.story}`,
          [["Story", d.story], ["Story URL", storyUrl], ["What should change, and source", d.change], ["Reply to", d.email]],
          {
            replyTo: (d.email as string) || undefined,
            tags: [{ name: "form", value: "correction" }, { name: "story", value: String(d.storyUrl ?? d.page).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 200) || "unknown" }],
          },
        )
      ).ok;
    }
    case "collaboration":
      return (
        await editor(
          `Collaboration enquiry: ${d.organisation}`,
          [
            ["Name", d.name],
            ["Organisation", d.organisation],
            ["Work email", d.email],
            ["Website", d.website],
            ["Interested in", label(COLLAB_INTERESTS, d.interest)],
            ["Place or region", d.place],
            ["Timing", label(COLLAB_TIMING, d.timing)],
            ["Message", d.message],
            ["Understands paid work is labelled and the editor has the final say", "Yes"],
          ],
          { replyTo: String(d.email) },
        )
      ).ok;
  }
}

