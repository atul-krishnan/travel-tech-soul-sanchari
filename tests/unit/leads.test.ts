import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { saveLead, PROMPT_CONSENT } from "@/lib/forms/leads";

const lead = { email: "  Reader@Example.com ", source: "woven-atlas", page: "/prompts/woven-atlas", consent: PROMPT_CONSENT };

beforeEach(() => {
  vi.stubEnv("FORMS_MODE", "live");
  vi.stubEnv("LEADS_MODE", "");
  vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "");
  vi.stubEnv("GOOGLE_SHEET_SECRET", "");
  vi.stubEnv("MAILERLITE_API_TOKEN", "");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("lead storage", () => {
  it("stores nothing in test mode", async () => {
    vi.stubEnv("FORMS_MODE", "test");
    vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/x/exec");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "info").mockImplementation(() => {});
    expect(await saveLead(lead)).toEqual({ ok: true, mode: "test" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("LEADS_MODE=live stores sign-ups even while the other forms stay in test mode", async () => {
    vi.stubEnv("FORMS_MODE", "test");
    vi.stubEnv("LEADS_MODE", "live");
    vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/x/exec");
    vi.stubEnv("GOOGLE_SHEET_SECRET", "s3cret");
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    expect(await saveLead(lead)).toMatchObject({ ok: true, mode: "live", store: "sheet" });
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("posts a tidy row to the Google Sheet web app, with the secret in the body", async () => {
    vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/x/exec");
    vi.stubEnv("GOOGLE_SHEET_SECRET", "s3cret");
    const fetchMock = vi.fn(async (_url: string, init: RequestInit) => {
      void init;
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);
    expect(await saveLead(lead)).toMatchObject({ ok: true, store: "sheet" });
    expect(fetchMock.mock.calls[0][0]).toBe("https://script.google.com/macros/s/x/exec");
    const sent = JSON.parse(String(fetchMock.mock.calls[0][1].body));
    expect(sent).toMatchObject({ secret: "s3cret", email: "reader@example.com", source: "woven-atlas", page: "/prompts/woven-atlas", consent: PROMPT_CONSENT });
    expect(sent.at).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(String(fetchMock.mock.calls[0][0])).not.toContain("s3cret");
  });

  it("reports a sheet that refuses the row, without leaking the email", async () => {
    vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/x/exec");
    vi.stubEnv("GOOGLE_SHEET_SECRET", "s3cret");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ ok: false, error: "forbidden" }), { status: 200 })));
    const res = await saveLead(lead);
    expect(res.ok).toBe(false);
    expect(res.error).toContain("forbidden");
    expect(res.error).not.toContain("example.com");
  });

  it("reports a timeout or network failure instead of throwing", async () => {
    vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/x/exec");
    vi.stubEnv("GOOGLE_SHEET_SECRET", "s3cret");
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new Error("The operation timed out"))));
    expect(await saveLead(lead)).toMatchObject({ ok: false, store: "sheet", error: "The operation timed out" });
  });

  it("needs the secret when a sheet URL is set", async () => {
    vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/x/exec");
    expect(await saveLead(lead)).toMatchObject({ ok: false, store: "sheet" });
  });

  it("falls back to MailerLite when no sheet is set", async () => {
    vi.stubEnv("MAILERLITE_API_TOKEN", "ml-token");
    vi.stubEnv("MAILERLITE_GROUP_LETTER", "111");
    vi.stubEnv("MAILERLITE_GROUP_PROMPTS", "222");
    const fetchMock = vi.fn(async (_url: string, init: RequestInit) => {
      void init;
      return new Response("{}", { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);
    expect(await saveLead(lead)).toMatchObject({ ok: true, store: "mailerlite" });
    const sent = JSON.parse(String(fetchMock.mock.calls[0][1].body));
    expect(sent).toMatchObject({ groups: ["111", "222"], status: "unconfirmed" });
  });

  it("says what to set when no store is configured", async () => {
    const res = await saveLead(lead);
    expect(res.ok).toBe(false);
    expect(res.error).toMatch(/GOOGLE_SHEET_WEBHOOK_URL/);
  });
});
