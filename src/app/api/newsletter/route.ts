import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type NewsletterBody = {
  email?: unknown;
  source?: unknown;
};

// Newsletter signup endpoint.
//
// TO GO LIVE: set the NEWSLETTER_PROVIDER_URL environment variable to an
// endpoint that accepts a POST of { email, source } (for example a Mailchimp,
// Buttondown, or ConvertKit form/API endpoint). Optionally set
// NEWSLETTER_PROVIDER_TOKEN for a bearer token. This call happens server-side,
// so the provider's keys are never exposed to the browser and the site's
// Content-Security-Policy (connect-src 'self') is respected.
//
// Until a provider is configured, valid signups are accepted and logged on the
// server but NOT stored anywhere. Connect a provider before promoting the
// newsletter so real signups are actually captured.
export async function POST(request: Request) {
  let body: NewsletterBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const source = typeof body.source === "string" ? body.source : "site";

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  const providerUrl = process.env.NEWSLETTER_PROVIDER_URL;

  if (providerUrl) {
    try {
      const response = await fetch(providerUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.NEWSLETTER_PROVIDER_TOKEN
            ? { Authorization: `Bearer ${process.env.NEWSLETTER_PROVIDER_TOKEN}` }
            : {}),
        },
        body: JSON.stringify({ email, source }),
      });

      if (!response.ok) {
        return NextResponse.json(
          { ok: false, error: "Could not subscribe right now. Please try again later." },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        { ok: false, error: "Could not subscribe right now. Please try again later." },
        { status: 502 }
      );
    }
  } else {
    // No provider connected yet — acknowledge without persisting.
    console.info(
      `[newsletter] signup received but not stored (no NEWSLETTER_PROVIDER_URL configured): ${email} (source: ${source})`
    );
  }

  return NextResponse.json({ ok: true });
}
