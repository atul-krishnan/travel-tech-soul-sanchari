# Vercel setup (owner)

Everything in the code is ready. These are the steps only you can do, in order.
Nothing here needs a paid plan: Vercel Hobby, Upstash free and Resend free cover it.
(Vercel's Hobby plan is for non-commercial use; if Soul Sanchari earns money, for example from sponsored stories, Vercel expects the Pro plan.)

## 1. Import the project (about 5 minutes)

1. Sign in at vercel.com with GitHub and choose **Add New → Project**.
2. Import `atul-krishnan/travel-tech-soul-sanchari`.
3. Framework preset: **Astro** (detected automatically). Build command `npm run build`, output directory left as default.
4. Before the first deploy, add the environment variables from step 3. You can also add them later and redeploy.

Every branch and pull request gets its own preview link (e.g. `travel-tech-soul-sanchari-git-….vercel.app`) that you can open on your phone. Preview builds show the site even while content placeholders remain; only the production build refuses to go live until they are resolved.

## 2. Add the free services

| Service | What to do | Where it shows up |
|---|---|---|
| **Upstash** (shared spam rate limit) | Vercel project → **Storage → Create → Upstash for Redis** (free), connect it to this project | Sets `KV_REST_API_URL` and `KV_REST_API_TOKEN` automatically |
| **Resend** (form email) | Sign up at resend.com, **Domains → Add** `soulsanchari.com`, add the DNS records it shows, create an API key | `RESEND_API_KEY` |
| **MailerLite** (newsletter) | Create the 7 groups (Letter, Kerala and Theyyam, Himalaya and road trips, Culture and history, International, Season calendar, Resources), switch on **Double opt-in for API and integrations**, create an API token | `MAILERLITE_API_TOKEN` and the 7 `MAILERLITE_GROUP_*` IDs |
| **Google Sheet** (prompt unlock sign-ups) | Follow `docs/google-sheet-leads.md`: a private Sheet plus a short Apps Script web app | `GOOGLE_SHEET_WEBHOOK_URL` and `GOOGLE_SHEET_SECRET` |
| **Google Analytics** | Create a GA4 property for `www.soulsanchari.com`; in its settings turn off Google signals and ads personalisation | `PUBLIC_GA_MEASUREMENT_ID` (`G-…`) |
| **Mailbox** | Make sure `contact@soulsanchari.com` exists and receives mail (MX records at your email provider) | — |

## 3. Environment variables

Vercel project → **Settings → Environment Variables**. Add each one for Production and Preview:

| Name | Value |
|---|---|
| `SITE_URL` | `https://www.soulsanchari.com` |
| `FORMS_MODE` | `test` at first; change to `live` after you have tried every form on a preview link |
| `RESEND_API_KEY` | from Resend |
| `EDITOR_EMAIL` | `contact@soulsanchari.com` (this is also the default) |
| `MAIL_FROM` | `Soul Sanchari <contact@soulsanchari.com>` |
| `MAILERLITE_API_TOKEN` | from MailerLite |
| `MAILERLITE_GROUP_LETTER`, `_KERALA`, `_HIMALAYA`, `_CULTURE`, `_INTERNATIONAL`, `_SEASON_CALENDAR`, `_RESOURCES` | group IDs from MailerLite |
| `LEADS_MODE` | `live` to store prompt unlock sign-ups (only the prompt pages; `FORMS_MODE` stays as it is) |
| `GOOGLE_SHEET_WEBHOOK_URL`, `GOOGLE_SHEET_SECRET` | from `docs/google-sheet-leads.md` (prompt unlock sign-ups). `MAILERLITE_GROUP_PROMPTS` is only needed if you use MailerLite for them instead |
| `PUBLIC_GA_MEASUREMENT_ID` | `G-…` from Google Analytics |
| `RATE_LIMIT_SALT` | any long random string |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | set for you by the Upstash integration |

Redeploy after changing variables (**Deployments → … → Redeploy**).

## 4. Domain (last)

1. Vercel project → **Settings → Domains** → add `www.soulsanchari.com` and `soulsanchari.com`.
2. Set **www.soulsanchari.com** as the primary domain; choose to redirect `soulsanchari.com` to it (308).
3. At your domain registrar, add the DNS records Vercel shows (usually a CNAME for `www` and an A record for the apex). Keep your existing MX and Resend records.
4. When it shows "Valid configuration", open the site and submit `https://www.soulsanchari.com/sitemap-index.xml` in Google Search Console.

## 5. Going live

The production build fails on purpose while `TODO(content)` items remain (logo, dates and the rest of `docs/launch-checklist.md`). The build log lists them. When the list is empty, the production deploy goes through.
