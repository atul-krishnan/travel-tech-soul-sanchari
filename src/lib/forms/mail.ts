import { Resend } from "resend";
import { isLive, RESEND_TEST_INBOX } from "./mode";
import { site } from "@/lib/site";

export interface Mail {
  to: "editor" | string;
  subject: string;
  text: string;
  replyTo?: string;
  tags?: { name: string; value: string }[];
}

export interface SendResult {
  ok: boolean;
  mode: "live" | "test" | "log";
  id?: string;
  error?: string;
}

/** Sends via Resend. In test mode, mail goes to Resend's test inbox (or the log when no key is set). */
export async function sendMail(mail: Mail): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  const live = isLive();
  const editor = process.env.EDITOR_EMAIL || site.email;
  const to = live ? (mail.to === "editor" ? editor : mail.to) : RESEND_TEST_INBOX;
  if (!to) return { ok: false, mode: "live", error: "EDITOR_EMAIL is not set" };

  if (!key) {
    if (live) return { ok: false, mode: "live", error: "RESEND_API_KEY is not set" };
    console.info(`[forms:test] would send "${mail.subject}" to ${mail.to === "editor" ? "editor" : "reader"}`);
    return { ok: true, mode: "log" };
  }

  const resend = new Resend(key);
  const { data, error } = await resend.emails.send({
    from: process.env.MAIL_FROM || `Soul Sanchari <${site.email}>`,
    to,
    subject: live ? mail.subject : `[TEST] ${mail.subject}`,
    text: mail.text,
    replyTo: mail.replyTo,
    tags: mail.tags,
  });
  if (error) return { ok: false, mode: live ? "live" : "test", error: error.message };
  return { ok: true, mode: live ? "live" : "test", id: data?.id };
}
