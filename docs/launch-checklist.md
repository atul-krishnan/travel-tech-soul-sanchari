# Launch checklist

`npm run build` lists everything still outstanding. The production build fails until all of it is resolved.

## Content needed

- [ ] The real logo SVG (replaces the drawn roundel in `src/components/Logo.astro`).
- [ ] Photo credits for every story and destination hero (`hero.credit` in each content file). Confirm each image's origin, and whether the Theyyam photograph was taken with permission (the Kerala hub caption says so).
- [ ] Captions for hero images, including the Theyyam field guide ("[Caption: …]").
- [ ] Publication dates for the two new stories (`published:` in `how-to-watch-a-theyyam-with-respect.mdx` and `kerala-visitors-few-go-north.mdx`).
- [ ] The rest of the Theyyam field guide body, if the board did not show all of it.
- [ ] Editor portrait (Home and About) and the About bio in Atul's own voice.
- [ ] Downloadable files for the six gated resources (put them in `public/files/` and set `file:`), and copy for the three new resources (Theyyam etiquette card, acclimatisation planner, itinerary template).
- [ ] Terms of use.
- [ ] Privacy notice: legal review, grievance officer name, retention periods. (Contact email is contact@soulsanchari.com.)

## Data to replace or confirm

- [ ] Kannur rainfall: replace climate-data.org modelled averages with IMD station normals (`src/data/kannur-rainfall.json`), then remove `todo`.
- [ ] Theyyam season and the "450+ forms" figure: confirm with kavu committees and Kerala Tourism, record the retrieval date (`src/data/theyyam-season.json`), then remove `todo`. Consider a primary source rather than a tour operator.
- [ ] When-to-go grid: confirm each row (`src/data/when-to-go.json`), then remove `todo`.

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
