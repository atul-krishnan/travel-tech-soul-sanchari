// Where prompt-unlock sign-ups are stored. No email is sent from here: the
// reader sees the prompt on the page straight away.
//
// Store, in order of preference:
//   1. A Google Sheet, through the Apps Script web app in docs/google-sheet-leads.md
//      (GOOGLE_SHEET_WEBHOOK_URL + GOOGLE_SHEET_SECRET). Rows are appended as typed;
//      there is no confirmation email, so clean the list before the first send.
//   2. MailerLite (MAILERLITE_API_TOKEN), as an unconfirmed double opt-in subscriber.
// Sign-ups are stored only when LEADS_MODE=live (this switch alone) or FORMS_MODE=live
// (every form). Otherwise nothing is stored or sent. LEADS_MODE lets the prompt pages
// go live without switching on the other forms, which need Resend and MailerLite first.
import { isLive } from "./mode";
import { subscribe } from "./mailerlite";

export interface Lead {
  email: string;
  /** Which prompt was unlocked, for example "woven-atlas". */
  source: string;
  /** Page path the form was on. */
  page: string;
  /** What the reader was told when they entered their email. */
  consent: string;
}

export interface LeadResult {
  ok: boolean;
  mode: "live" | "test";
  store?: "sheet" | "mailerlite";
  error?: string;
}

/** Recorded next to every row, so there is a record of what the reader agreed to. */
export const PROMPT_CONSENT = "Unlocked a prompt; told they would join the Sanchari Letter (unsubscribe link in every email)";

export const GUIDE_CONSENT = "Unlocked a guide page; told they would join the Sanchari Letter (unsubscribe link in every email)";

const SHEET_TIMEOUT_MS = 6000;

const leadsLive = () => process.env.LEADS_MODE === "live" || isLive();

export async function saveLead(lead: Lead): Promise<LeadResult> {
  if (!leadsLive()) {
    console.info(`[forms:test] would save a sign-up from ${lead.source}`);
    return { ok: true, mode: "test" };
  }
  const sheet = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (sheet) return saveToSheet(sheet, lead);
  if (process.env.MAILERLITE_API_TOKEN) {
    const res = await subscribe({ email: lead.email, groups: ["letter", "prompts"], fields: { signup_source: lead.page } });
    return { ...res, store: "mailerlite" };
  }
  return { ok: false, mode: "live", error: "Set GOOGLE_SHEET_WEBHOOK_URL (or MAILERLITE_API_TOKEN) to store sign-ups" };
}

async function saveToSheet(url: string, lead: Lead): Promise<LeadResult> {
  const secret = process.env.GOOGLE_SHEET_SECRET;
  if (!secret) return { ok: false, mode: "live", store: "sheet", error: "GOOGLE_SHEET_SECRET is not set" };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        email: lead.email.trim().toLowerCase(),
        source: lead.source,
        page: lead.page,
        consent: lead.consent,
        at: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(SHEET_TIMEOUT_MS),
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !body?.ok) {
      return { ok: false, mode: "live", store: "sheet", error: `Sheet responded ${res.status}${body?.error ? `: ${body.error}` : ""}` };
    }
    return { ok: true, mode: "live", store: "sheet" };
  } catch (err) {
    return { ok: false, mode: "live", store: "sheet", error: err instanceof Error ? err.message : String(err) };
  }
}
