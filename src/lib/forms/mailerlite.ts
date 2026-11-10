import { isLive } from "./mode";

const API = "https://connect.mailerlite.com/api/subscribers";

const GROUP_ENV: Record<string, string> = {
  letter: "MAILERLITE_GROUP_LETTER",
  kerala: "MAILERLITE_GROUP_KERALA",
  himalaya: "MAILERLITE_GROUP_HIMALAYA",
  culture: "MAILERLITE_GROUP_CULTURE",
  international: "MAILERLITE_GROUP_INTERNATIONAL",
  "season-calendar": "MAILERLITE_GROUP_SEASON_CALENDAR",
  resources: "MAILERLITE_GROUP_RESOURCES",
  prompts: "MAILERLITE_GROUP_PROMPTS",
};

export interface Subscription {
  email: string;
  /** Group keys from GROUP_ENV */
  groups: string[];
  fields?: Record<string, string>;
}

/**
 * Adds a subscriber as "unconfirmed" so MailerLite sends its double opt-in
 * confirmation email (requires "Double opt-in for API and integrations" to be
 * switched on in the MailerLite account). Nobody receives the Letter until
 * they click the confirmation link.
 */
export async function subscribe(sub: Subscription): Promise<{ ok: boolean; mode: "live" | "test"; error?: string }> {
  if (!isLive()) {
    console.info(`[forms:test] would subscribe a reader to groups: ${sub.groups.join(", ") || "none"}`);
    return { ok: true, mode: "test" };
  }
  const token = process.env.MAILERLITE_API_TOKEN;
  if (!token) return { ok: false, mode: "live", error: "MAILERLITE_API_TOKEN is not set" };

  const groups = sub.groups.map((g) => process.env[GROUP_ENV[g] ?? ""]).filter((id): id is string => Boolean(id));
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ email: sub.email, groups, status: "unconfirmed", fields: sub.fields }),
  });
  if (!res.ok) return { ok: false, mode: "live", error: `MailerLite responded ${res.status}` };
  return { ok: true, mode: "live" };
}
