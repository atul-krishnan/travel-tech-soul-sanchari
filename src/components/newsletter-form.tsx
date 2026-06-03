"use client";

import { FormEvent, useState } from "react";

type NewsletterFormProps = {
  source: string;
  leadMagnet?: string;
  compact?: boolean;
};

export function NewsletterForm({
  source,
  leadMagnet = "Monsoon Road Trip Packing Checklist",
  compact = false,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;

    window.localStorage.setItem(
      "soul-sanchari-letter",
      JSON.stringify({ email, source, leadMagnet, submittedAt: new Date().toISOString() }),
    );
    setSubmitted(true);
  }

  return (
    <div className={compact ? "rounded-lg bg-forest p-6 text-ivory" : "rounded-lg bg-forest p-8 text-ivory shadow-sm"}>
      <p className="text-xs font-bold uppercase text-brass">The Sanchari Letter</p>
      <h2 className={compact ? "mt-2 font-serif text-3xl" : "mt-3 font-serif text-5xl leading-none"}>
        Roads, culture notes and seasonal guides in your inbox.
      </h2>
      <p className="mt-4 text-sm leading-7 text-ivory/72">
        Join the launch list and get the free {leadMagnet}. Replace this V1 form with
        your newsletter provider when ready.
      </p>
      {submitted ? (
        <p className="mt-5 rounded-lg bg-ivory px-4 py-3 text-sm font-semibold text-forest">
          You are saved locally for the launch list. Connect a newsletter provider before going live.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor={`newsletter-${source}`}>
            Email address
          </label>
          <input
            id={`newsletter-${source}`}
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="min-h-12 flex-1 rounded-full border border-ivory/20 bg-ivory px-5 text-sm text-ink outline-none focus:border-brass"
          />
          <button
            type="submit"
            className="min-h-12 rounded-full bg-brass px-6 text-sm font-bold text-ink transition hover:bg-ivory"
          >
            Get the checklist
          </button>
        </form>
      )}
    </div>
  );
}

