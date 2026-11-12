import { beforeEach, describe, expect, it, vi } from "vitest";
import { handleForm, type Deps } from "@/lib/forms/handle";
import { forms } from "@/lib/forms/definitions";
import { isBot, rateLimit, rateLimitMemory, resetRateLimit, upstashConfig, RATE_LIMIT } from "@/lib/forms/spam";

const NOW = 1_800_000_000_000;
const started = String(NOW - 10_000);

const PROMPT = { slug: "woven-atlas", title: "The Woven Atlas city poster prompt", prompt: "SECRET PROMPT TEXT [CITY]", tips: ["Change only the city."] };

function deps(
  over: Partial<Deps> = {},
): Deps & { sendMail: ReturnType<typeof vi.fn>; subscribe: ReturnType<typeof vi.fn>; saveLead: ReturnType<typeof vi.fn> } {
  return {
    sendMail: vi.fn(async () => ({ ok: true, mode: "test" as const })),
    subscribe: vi.fn(async () => ({ ok: true, mode: "test" as const })),
    saveLead: vi.fn(async () => ({ ok: true, mode: "test" as const })),
    findPrompt: async (slug: string) => (slug === "woven-atlas" ? PROMPT : null),
    findResource: async (slug: string) => (slug === "monsoon-packing-checklist" ? { title: "Monsoon packing checklist", url: "https://www.soulsanchari.com/files/m.pdf" } : null),
    site: "https://www.soulsanchari.com/",
    now: NOW,
    ...over,
  } as never;
}

const valid: Record<keyof typeof forms, Record<string, unknown>> = {
  newsletter: { email: "reader@example.com", interests: ["kerala", "culture"] },
  "season-calendar": { email: "reader@example.com", window: "jan-feb", consent: "on" },
  kavu: { kavu: "Example kavu", village: "Village, Kannur", dates: "14 to 16 January", visitors: "yes", contact: "committee@example.com", permission: "on" },
  "resource-gate": { email: "reader@example.com", resource: "monsoon-packing-checklist" },
  "prompt-unlock": { email: "reader@example.com", prompt: "woven-atlas" },
  "guide-unlock": { email: "reader@example.com", guide: "theyyam" },
  "resource-request": { what: "A family trip to Rajasthan", format: "checklist" },
  "suggest-place": { place: "Majuli", region: "india-east-northeast", why: "River island culture" },
  contact: { name: "Asha", email: "asha@example.com", topic: "story-idea", message: "Hello" },
  correction: { story: "Kerala data story", change: "Kasaragod figure", storyUrl: "/blog/kerala-visitors-few-go-north" },
  collaboration: { name: "Ravi", organisation: "Homestay", email: "ravi@example.org", website: "https://example.org", interest: "stay-feature", timing: "this-season", message: "We run a homestay", consent: "on" },
};

beforeEach(() => {
  resetRateLimit();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("every form", () => {
  for (const name of Object.keys(forms) as (keyof typeof forms)[]) {
    it(`${name}: accepts a valid submission and delivers it`, async () => {
      const d = deps();
      const res = await handleForm(name, { ...valid[name], _started: started }, `1.1.1.${name.length}`, d);
      expect(res).toMatchObject({ status: 200, ok: true });
      expect(d.sendMail.mock.calls.length + d.subscribe.mock.calls.length + d.saveLead.mock.calls.length).toBeGreaterThan(0);
    });

    it(`${name}: rejects an empty submission with field errors`, async () => {
      const res = await handleForm(name, { _started: started }, `2.2.2.${name.length}`, deps());
      expect(res.status).toBe(422);
      expect(Object.keys(res.errors ?? {}).length).toBeGreaterThan(0);
    });
  }
});

describe("validation", () => {
  it("explains a bad email address", async () => {
    const res = await handleForm("newsletter", { email: "not-an-email", _started: started }, "3.3.3.3", deps());
    expect(res.errors?.email).toMatch(/valid email/);
  });

  it("requires explicit consent for the season calendar", async () => {
    const res = await handleForm("season-calendar", { email: "a@b.co", window: "may", _started: started }, "3.3.3.4", deps());
    expect(res.errors?.consent).toBeTruthy();
  });

  it("requires committee permission for kavu dates", async () => {
    const { permission: _p, ...rest } = valid.kavu;
    const res = await handleForm("kavu", { ...rest, _started: started }, "3.3.3.5", deps());
    expect(res.errors?.permission).toBeTruthy();
  });

  it("accepts FormData with repeated interest checkboxes", async () => {
    const fd = new FormData();
    fd.append("email", "reader@example.com");
    fd.append("interests", "kerala");
    fd.append("interests", "international");
    fd.append("_started", started);
    const d = deps();
    const res = await handleForm("newsletter", fd, "3.3.3.6", d);
    expect(res.ok).toBe(true);
    expect(d.subscribe.mock.calls[0][0].groups).toEqual(["letter", "kerala", "international"]);
  });
});

describe("delivery", () => {
  it("holds kavu dates for review and never publishes them", async () => {
    const d = deps();
    await handleForm("kavu", { ...valid.kavu, _started: started }, "4.4.4.1", d);
    const mail = d.sendMail.mock.calls[0][0];
    expect(mail.to).toBe("editor");
    expect(mail.subject).toMatch(/^\[Held for review\]/);
    expect(mail.text).toMatch(/Never auto-published/);
  });

  it("tags corrections with the story URL", async () => {
    const d = deps();
    await handleForm("correction", { ...valid.correction, _started: started }, "4.4.4.2", d);
    const mail = d.sendMail.mock.calls[0][0];
    expect(mail.text).toContain("https://www.soulsanchari.com/blog/kerala-visitors-few-go-north");
    expect(mail.tags).toContainEqual({ name: "story", value: "_blog_kerala-visitors-few-go-north" });
  });

  it("emails the resource and only subscribes when the reader opts in", async () => {
    const d = deps();
    await handleForm("resource-gate", { ...valid["resource-gate"], _started: started }, "4.4.4.3", d);
    expect(d.sendMail.mock.calls[0][0].to).toBe("reader@example.com");
    expect(d.sendMail.mock.calls[0][0].text).toContain("https://www.soulsanchari.com/files/m.pdf");
    expect(d.subscribe).not.toHaveBeenCalled();

    const d2 = deps();
    await handleForm("resource-gate", { ...valid["resource-gate"], letter: "on", _started: started }, "4.4.4.4", d2);
    expect(d2.subscribe).toHaveBeenCalledOnce();
  });

  it("reports a failure when the provider fails", async () => {
    const d = deps({ sendMail: vi.fn(async () => ({ ok: false, mode: "test" as const, error: "down" })) });
    const res = await handleForm("contact", { ...valid.contact, _started: started }, "4.4.4.5", d);
    expect(res).toMatchObject({ status: 502, ok: false });
  });
});

describe("guide unlock", () => {
  it("stores the sign-up and tells the page to open the guide", async () => {
    const d = deps();
    const res = await handleForm("guide-unlock", { email: "reader@example.com", guide: "theyyam", page: "/theyyam", _started: started }, "7.7.8.1", d);
    expect(res).toMatchObject({ status: 200, ok: true, data: { guide: "theyyam" } });
    expect(d.saveLead.mock.calls[0][0]).toMatchObject({ email: "reader@example.com", source: "guide:theyyam", page: "/theyyam" });
    expect(d.sendMail).not.toHaveBeenCalled();
  });

  it("still opens the guide when the sign-up store is down", async () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const d = deps({ saveLead: vi.fn(async () => ({ ok: false, mode: "live" as const, error: "Sheet responded 500" })) });
    const res = await handleForm("guide-unlock", { ...valid["guide-unlock"], _started: started }, "7.7.8.2", d);
    expect(res).toMatchObject({ status: 200, ok: true, data: { guide: "theyyam" } });
    err.mockRestore();
  });

  it("rejects an unknown guide", async () => {
    const d = deps();
    const res = await handleForm("guide-unlock", { email: "reader@example.com", guide: "nope", _started: started }, "7.7.8.3", d);
    expect(res).toMatchObject({ status: 422, ok: false });
    expect(d.saveLead).not.toHaveBeenCalled();
  });
});

describe("prompt unlock", () => {
  it("stores the sign-up and returns the prompt for the page to show", async () => {
    const d = deps();
    const res = await handleForm("prompt-unlock", { email: "Reader@Example.com", prompt: "woven-atlas", page: "/prompts/woven-atlas", _started: started }, "7.7.7.1", d);
    expect(res).toMatchObject({ status: 200, ok: true, data: { prompt: PROMPT } });
    expect(d.saveLead).toHaveBeenCalledOnce();
    expect(d.saveLead.mock.calls[0][0]).toMatchObject({ email: "Reader@Example.com", source: "woven-atlas", page: "/prompts/woven-atlas" });
    expect(d.sendMail).not.toHaveBeenCalled();
  });

  it("still shows the prompt when the sign-up store is down, and logs it", async () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const d = deps({ saveLead: vi.fn(async () => ({ ok: false, mode: "live" as const, error: "Sheet responded 500" })) });
    const res = await handleForm("prompt-unlock", { ...valid["prompt-unlock"], _started: started }, "7.7.7.2", d);
    expect(res).toMatchObject({ status: 200, ok: true, data: { prompt: PROMPT } });
    expect(err).toHaveBeenCalled();
    err.mockRestore();
  });

  it("still shows the prompt when the sign-up store throws", async () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const d = deps({ saveLead: vi.fn(async () => Promise.reject(new Error("boom"))) });
    const res = await handleForm("prompt-unlock", { ...valid["prompt-unlock"], _started: started }, "7.7.7.3", d);
    expect(res).toMatchObject({ status: 200, ok: true });
    err.mockRestore();
  });

  it("does not store anything for an unknown prompt", async () => {
    const d = deps();
    const res = await handleForm("prompt-unlock", { email: "reader@example.com", prompt: "nope", _started: started }, "7.7.7.4", d);
    expect(res).toMatchObject({ status: 404, ok: false });
    expect(res.data).toBeUndefined();
    expect(d.saveLead).not.toHaveBeenCalled();
  });

  it("never returns the prompt for a bad email, a bot or a rate-limited caller", async () => {
    const d = deps();
    const bad = await handleForm("prompt-unlock", { email: "not-an-email", prompt: "woven-atlas", _started: started }, "7.7.7.5", d);
    expect(bad.status).toBe(422);
    expect(JSON.stringify(bad)).not.toContain("SECRET PROMPT TEXT");

    const bot = await handleForm("prompt-unlock", { ...valid["prompt-unlock"], company_url: "http://spam", _started: started }, "7.7.7.6", d);
    expect(bot.data).toBeUndefined();
    expect(d.saveLead).not.toHaveBeenCalled();

    let last;
    for (let i = 0; i <= RATE_LIMIT.max; i++) last = await handleForm("prompt-unlock", { ...valid["prompt-unlock"], _started: started }, "7.7.7.7", deps());
    expect(last).toMatchObject({ status: 429, ok: false });
    expect(last?.data).toBeUndefined();
  });
});

describe("spam protection", () => {
  it("silently accepts but drops honeypot submissions", async () => {
    const d = deps();
    const res = await handleForm("contact", { ...valid.contact, company_url: "http://spam", _started: started }, "5.5.5.1", d);
    expect(res.ok).toBe(true);
    expect(d.sendMail).not.toHaveBeenCalled();
  });

  it("drops submissions filled faster than a person could", () => {
    expect(isBot("", String(NOW - 500), NOW)).toBe(true);
    expect(isBot("", String(NOW - 5000), NOW)).toBe(false);
    expect(isBot("", "", NOW)).toBe(false); // no JS: rely on honeypot + rate limit
  });

  it("rate limits repeated submissions from one address", async () => {
    for (let i = 0; i < RATE_LIMIT.max; i++) expect(rateLimitMemory("k", NOW).ok).toBe(true);
    expect(rateLimitMemory("k", NOW).ok).toBe(false);
    expect(rateLimitMemory("k", NOW + RATE_LIMIT.windowMs + 1).ok).toBe(true);
  });

  it("reads Upstash settings from either the Vercel integration or a direct database", () => {
    expect(upstashConfig({})).toBeNull();
    expect(upstashConfig({ KV_REST_API_URL: "https://kv.example/", KV_REST_API_TOKEN: "t" })).toEqual({ url: "https://kv.example", token: "t" });
    expect(upstashConfig({ UPSTASH_REDIS_REST_URL: "https://u.example", UPSTASH_REDIS_REST_TOKEN: "u" })).toEqual({ url: "https://u.example", token: "u" });
  });

  it("shares the limit through Upstash when it is configured", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://u.example");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "secret");
    let count = 0;
    const fetchMock = vi.fn(async (_url: string, init: RequestInit) => {
      const cmds = JSON.parse(String(init.body));
      expect(cmds[0][0]).toBe("INCR");
      count++;
      return new Response(JSON.stringify([{ result: count }, { result: 1 }, { result: 420 }]));
    });
    vi.stubGlobal("fetch", fetchMock);
    for (let i = 0; i < RATE_LIMIT.max; i++) expect((await rateLimit("shared", NOW)).ok).toBe(true);
    expect(await rateLimit("shared", NOW)).toEqual({ ok: false, retryAfter: 420 });
    expect(fetchMock.mock.calls[0][0]).toBe("https://u.example/pipeline");
    expect((fetchMock.mock.calls[0][1].headers as Record<string, string>).Authorization).toBe("Bearer secret");
  });

  it("falls back to the per-instance limit if Upstash is down", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://u.example");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "secret");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("down", { status: 503 })));
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect((await rateLimit("fallback", NOW)).ok).toBe(true);
  });

  it("returns 429 once the limit is hit", async () => {
    let last;
    for (let i = 0; i <= RATE_LIMIT.max; i++) last = await handleForm("contact", { ...valid.contact, _started: started }, "6.6.6.6", deps());
    expect(last).toMatchObject({ status: 429, ok: false });
  });
});
