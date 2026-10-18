import { afterEach, describe, expect, it, vi } from "vitest";
import { sendMail } from "@/lib/forms/mail";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

// Captures what would be sent to Resend; nothing leaves the machine.
function captureResend() {
  const sent: Record<string, unknown>[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init: RequestInit) => {
      sent.push(JSON.parse(String(init.body)));
      return new Response(JSON.stringify({ id: "test-id" }), { status: 200, headers: { "content-type": "application/json" } });
    }),
  );
  return sent;
}

describe("form email", () => {
  it("in live mode goes to and comes from contact@soulsanchari.com by default", async () => {
    vi.stubEnv("FORMS_MODE", "live");
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("EDITOR_EMAIL", "");
    vi.stubEnv("MAIL_FROM", "");
    const sent = captureResend();
    const res = await sendMail({ to: "editor", subject: "Message", text: "Hello", replyTo: "reader@example.com" });
    expect(res.ok).toBe(true);
    expect(sent[0]).toMatchObject({
      to: "contact@soulsanchari.com",
      from: "Soul Sanchari <contact@soulsanchari.com>",
      reply_to: "reader@example.com",
      subject: "Message",
    });
  });

  it("in test mode never reaches a real inbox", async () => {
    vi.stubEnv("FORMS_MODE", "test");
    vi.stubEnv("RESEND_API_KEY", "re_test");
    const sent = captureResend();
    await sendMail({ to: "editor", subject: "Message", text: "Hello" });
    expect(sent[0]).toMatchObject({ to: "delivered@resend.dev", subject: "[TEST] Message" });
  });
});
