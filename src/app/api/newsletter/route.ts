import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type NewsletterBody = {
  email?: unknown;
  source?: unknown;
};

// Newsletter signup endpoint.
//
// TO GO LIVE: set two environment variables (in Vercel, then redeploy):
//   NEWSLETTER_PROVIDER_URL   -> https://connect.mailerlite.com/api/subscribers
//   NEWSLETTER_PROVIDER_TOKEN -> your MailerLite API token
// The call happens server-side, so the token is never exposed to the browser
// and the site's Content-Security-Policy (connect-src 'self') is respected.
//
// The body sent matches MailerLite's subscriber API: { email, fields }. We
// record where each signup happened in a `signup_source` custom field when it
// exists; if that field hasn't been created in MailerLite, the request falls
// back to email-only so a signup is never lost to a missing-field error.
//
// Until NEWSLETTER_PROVIDER_URL is set, valid signups are accepted and logged
// on the server but NOT stored anywhere. Connect the provider before promoting
// the newsletter so real signups are actually captured.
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
    const url = providerUrl;
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(process.env.NEWSLETTER_PROVIDER_TOKEN
        ? { Authorization: `Bearer ${process.env.NEWSLETTER_PROVIDER_TOKEN}` }
        : {}),
    };
    const subscribe = (payload: Record<string, unknown>) =>
      fetch(url, { method: "POST", headers, body: JSON.stringify(payload) });

    try {
      // Preferred: capture the email plus where it came from.
      let response = await subscribe({ email, fields: { signup_source: source } });
      // Fallback: if the `signup_source` custom field doesn't exist yet, retry
      // with just the email so the subscriber is still captured.
      if (!response.ok) {
        response = await subscribe({ email });
      }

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
