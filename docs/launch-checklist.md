# Launch checklist

`npm run build` lists everything still outstanding. The production build fails until all of it is resolved.

## Content needed (waiting on Atul)

- [ ] Replace the placeholder photos with real ones over time (drop the file in `src/assets/images` and point `hero.image` at it).
- [ ] Publication dates for the two new stories (`published:` in `how-to-watch-a-theyyam-with-respect.mdx` and `kerala-visitors-few-go-north.mdx`).
- [ ] The rest of the Theyyam field guide body, if the board did not show all of it.
- [ ] Downloadable files for the six gated resources (put them in `public/files/` and set `file:`), and copy for the three new resources (Theyyam etiquette card, acclimatisation planner, itinerary template).

## Data to confirm

- [ ] When-to-go grid (`src/data/when-to-go.json`): every row needs confirming against a source Atul trusts; then remove `todo`.

## Done

- [x] About bio, Terms, and the Privacy retention, grievance and date details (18 October 2026).
- [x] Theyyam season and forms figure now cite Kerala Tourism (retrieved 2026-10-18).
- [x] Kannur rainfall is labelled as modelled climate averages, not station data.
- [ ] Owner: set Google Analytics data retention to 2 months (GA4 Admin, Data collection and modification, Data retention) so the Privacy notice stays true.

## Accounts and settings (owner to do)

Full steps: `docs/vercel-setup.md`.


- [ ] **Vercel**: import the repo (preset Astro), add `www.soulsanchari.com` and the apex, set environment variables from `.env.example`.
- [ ] **MailerLite**: create the groups (letter, four interests, season calendar, resources), switch on *Double opt-in for API and integrations*, create an API token.
- [ ] **Email**: set up the contact@soulsanchari.com mailbox (MX records) so replies arrive.
- [ ] **Resend**: verify soulsanchari.com as a sending domain and create an API key. Form messages go to contact@soulsanchari.com and are sent from it.
- [ ] **Upstash**: add Upstash for Redis from the Vercel Marketplace (free) for a shared spam rate limit.
- [ ] Set `FORMS_MODE=live` only after a test run in preview.
- [ ] **Google Analytics**: create a GA4 property for www.soulsanchari.com, turn off Google signals and ads personalisation, and set its measurement ID as `PUBLIC_GA_MEASUREMENT_ID` in Vercel.
- [ ] After DNS: submit `https://www.soulsanchari.com/sitemap-index.xml` in Search Console.
