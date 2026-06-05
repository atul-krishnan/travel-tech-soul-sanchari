"use client";

import { useState } from "react";

type WaitlistFormProps = {
  source?: string;
  whatsappHref: string;
};

type Status = "idle" | "loading" | "success" | "error";

// Waitlist capture for the Airplane Mode retreats. Posts to the same
// /api/newsletter endpoint as the main newsletter (which forwards to the
// configured provider and tags the lead by `source`), so the first paid
// cohort can be built from a real list. WhatsApp is offered as the warm
// secondary path for people who would rather talk than type.
export function WaitlistForm({
  source = "airplane-mode-waitlist",
  whatsappHref,
}: WaitlistFormProps) {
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
    <div className="rounded-lg border border-brass/30 bg-forest p-8 text-ivory shadow-sm md:p-10">
      <p className="text-xs font-bold uppercase text-brass">The first cohort</p>
      <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight text-ivory md:text-5xl">
        Get first access to the first Airplane Mode retreat.
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-ivory/78">
        We are opening a small first cohort. Leave your email and you will be the
        first to hear the dates, the route and the price — before it goes public.
        No spam, no auto-charges, just an early seat at the table.
      </p>

      {status === "success" ? (
        <p
          role="status"
          className="mt-6 rounded-lg bg-ivory/10 px-4 py-3 text-sm font-semibold text-ivory"
        >
          You&apos;re on the list. We&apos;ll be in touch the moment the first
          dates are set. If you&apos;d like to talk sooner, message us on
          WhatsApp below.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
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
            {status === "loading" ? "Adding you…" : "Join the waitlist"}
          </button>
        </form>
      )}

      {status === "error" ? (
        <p role="alert" className="mt-3 text-sm font-semibold text-clay">
          {message}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 border-t border-ivory/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-7 text-ivory/70">
          Prefer to ask a question first? Talk to a human.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-ivory/40 px-5 py-3 text-sm font-bold text-ivory transition hover:bg-ivory hover:text-forest"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.8c2.17 0 4.2.85 5.74 2.38a8.07 8.07 0 0 1 2.38 5.73c0 4.48-3.64 8.12-8.12 8.12a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.12.82.83-3.04-.19-.31a8.07 8.07 0 0 1-1.24-4.28c0-4.48 3.64-8.12 8.12-8.12Zm4.69 11.47c-.26-.13-1.52-.75-1.76-.83-.24-.09-.41-.13-.59.13-.17.26-.67.83-.82 1-.15.17-.3.2-.56.07-.26-.13-1.09-.4-2.07-1.28-.77-.68-1.28-1.53-1.43-1.79-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.46.13-.15.17-.26.26-.43.09-.17.04-.33-.02-.46-.07-.13-.59-1.42-.81-1.94-.21-.51-.43-.44-.59-.45l-.5-.01c-.17 0-.46.07-.7.33-.24.26-.92.9-.92 2.2 0 1.3.94 2.55 1.07 2.72.13.17 1.85 2.82 4.48 3.95.63.27 1.11.43 1.49.55.63.2 1.2.17 1.65.1.5-.07 1.52-.62 1.74-1.22.21-.6.21-1.11.15-1.22-.06-.11-.24-.17-.5-.3Z" />
          </svg>
          WhatsApp us
        </a>
      </div>
    </div>
  );
}
