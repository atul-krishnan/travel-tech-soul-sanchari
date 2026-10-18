// Spam protection without third-party scripts: a honeypot field, a minimum
// fill time, and a per-IP rate limit.
//
// The rate limit is shared across all server instances when Upstash Redis is
// configured (free tier; Vercel's Upstash integration sets the KV_* variables,
// a direct Upstash database gives UPSTASH_REDIS_REST_*). Without it, or if
// Upstash is unreachable, each instance keeps its own count in memory.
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

export type LimitResult = { ok: boolean; retryAfter: number };

/** Per-instance fallback limiter. */
export function rateLimitMemory(key: string, now = Date.now(), limit = RATE_LIMIT): LimitResult {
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

export function upstashConfig(env: Record<string, string | undefined> = process.env) {
  const url = env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

/**
 * Shared fixed-window limiter on Upstash's REST API: INCR the key, start its
 * expiry on the first hit, read the remaining time.
 */
async function rateLimitUpstash(key: string, cfg: { url: string; token: string }, limit = RATE_LIMIT): Promise<LimitResult> {
  const k = `rl:${key}`;
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify([
      ["INCR", k],
      ["EXPIRE", k, String(Math.ceil(limit.windowMs / 1000)), "NX"],
      ["TTL", k],
    ]),
    signal: AbortSignal.timeout(1500),
  });
  if (!res.ok) throw new Error(`Upstash responded ${res.status}`);
  const [count, , ttl] = (await res.json()) as { result: number }[];
  return count.result > limit.max ? { ok: false, retryAfter: Math.max(1, ttl.result) } : { ok: true, retryAfter: 0 };
}

export async function rateLimit(key: string, now = Date.now(), limit = RATE_LIMIT): Promise<LimitResult> {
  const cfg = upstashConfig();
  if (cfg) {
    try {
      return await rateLimitUpstash(key, cfg, limit);
    } catch (err) {
      console.warn("[forms] shared rate limit unavailable, using per-instance limit:", err instanceof Error ? err.message : err);
    }
  }
  return rateLimitMemory(key, now, limit);
}
