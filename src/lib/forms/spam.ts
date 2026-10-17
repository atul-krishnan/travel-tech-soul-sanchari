// Spam protection without third-party scripts: a honeypot field, a minimum
// fill time, and a per-IP rate limit. The limiter is in memory, so it is per
// server instance; swap `store` for Upstash/Vercel KV if abuse appears.
import { createHash } from "node:crypto";

export const MIN_FILL_MS = 2500;

export function isBot(honeypot: unknown, startedAt: unknown, now = Date.now()): boolean {
  if (typeof honeypot === "string" && honeypot.trim() !== "") return true;
  const started = Number(startedAt);
  // No timestamp means JavaScript was off: rely on honeypot and rate limit.
  if (!startedAt || !Number.isFinite(started)) return false;
  return now - started < MIN_FILL_MS;
}

type Bucket = { count: number; resetAt: number };
const store = new Map<string, Bucket>();

// FORMS_RATE_LIMIT raises the cap for end-to-end tests, where every request
// comes from one address.
export const RATE_LIMIT = { max: Number(process.env.FORMS_RATE_LIMIT) || 5, windowMs: 10 * 60 * 1000 };

/** Hash the IP so no raw address is held, even in memory. */
export const clientKey = (ip: string, form: string, salt = process.env.RATE_LIMIT_SALT ?? "soul-sanchari") =>
  createHash("sha256").update(`${salt}:${form}:${ip}`).digest("hex");

export function rateLimit(key: string, now = Date.now(), limit = RATE_LIMIT): { ok: boolean; retryAfter: number } {
  const b = store.get(key);
  if (!b || b.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + limit.windowMs });
    if (store.size > 5000) for (const [k, v] of store) if (v.resetAt <= now) store.delete(k);
    return { ok: true, retryAfter: 0 };
  }
  b.count++;
  return b.count > limit.max ? { ok: false, retryAfter: Math.ceil((b.resetAt - now) / 1000) } : { ok: true, retryAfter: 0 };
}

export const resetRateLimit = () => store.clear();
