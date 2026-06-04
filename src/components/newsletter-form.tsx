"use client";

import { useState } from "react";

type NewsletterFormProps = {
  source?: string;
  leadMagnet?: string;
  compact?: boolean;
};

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({
  source = "site",
  leadMagnet,
  compact = false,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (response.ok && data.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div
      className={
        compact
          ? "rounded-lg border border-brass/25 bg-forest p-6 text-ivory shadow-sm"
          : "rounded-lg border border-brass/25 bg-forest p-8 text-ivory shadow-sm md:p-10"
      }
    >
      <p className="text-xs font-bold uppercase text-brass">The Sanchari Letter</p>
      <h2
        className={
          compact
            ? "mt-2 max-w-2xl font-serif text-3xl leading-tight text-ivory"
            : "mt-3 max-w-4xl font-serif text-4xl leading-tight text-ivory md:text-5xl"
        }
      >
        Roads, culture notes and seasonal guides, in your inbox.
      </h2>
      <p
        className={
          compact
            ? "mt-4 max-w-2xl text-sm leading-7 text-ivory/76"
            : "mt-5 max-w-3xl text-base leading-8 text-ivory/76"
        }
      >
        Slow travel notes, route guides, and seasonal advice for Indian
        travellers — a few times a season, no spam.
        {leadMagnet ? ` Sign up and we'll send you the ${leadMagnet} to start.` : ""}
      </p>

      {status === "success" ? (
        <p
          role="status"
          className="mt-6 rounded-lg bg-ivory/10 px-4 py-3 text-sm font-semibold text-ivory"
        >
          Thank you — you&apos;re on the list. Watch your inbox for the next letter.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label htmlFor={`newsletter-email-${source}`} className="sr-only">
            Email address
          </label>
          <input
            id={`newsletter-email-${source}`}
            type="email"
            name="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={status === "error"}
            className="w-full rounded-full border border-ivory/25 bg-ivory/10 px-5 py-3 text-sm text-ivory placeholder:text-ivory/50 focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/40 sm:max-w-xs"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-full bg-brass px-6 py-3 text-sm font-bold text-ink transition hover:bg-ivory disabled:opacity-60"
          >
            {status === "loading" ? "Signing up…" : "Sign up"}
          </button>
        </form>
      )}

      {status === "error" ? (
        <p role="alert" className="mt-3 text-sm font-semibold text-clay">
          {message}
        </p>
      ) : null}
    </div>
  );
}
