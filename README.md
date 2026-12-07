# Soul Sanchari

Stories on India's roads, cultures and seasons, and the places beyond, for people who love stories.
Editorial only. Run by Nirveya Ventures LLP.

Built with [Astro](https://astro.build) 7, MDX content collections and plain CSS. Pages are static; only the
form endpoint (`/api/forms/*`) runs on the server (Vercel functions). No third-party scripts, no tracking.

```bash
npm install
npm run dev            # http://localhost:4321 (forms in test mode)
npm run build          # production build; fails while placeholders remain
npm run build:preview  # same build, placeholder report only
npm run lint && npm run check && npm test
npm run test:e2e       # Playwright: axe, all nine forms, keyboard, redirects (both 1280 and 390 px)
npm run screenshots    # full-page screenshots into test-results/screenshots
```

Node 22.22 or newer.

## Publish a story

Add **one file** to `src/content/stories/`. The file name becomes the URL: `my-story.mdx` is served at
`/blog/my-story`. It then appears on Stories, in its section filter, on its destination pages, in the
sitemap and in the RSS feed.

```mdx
---
title: "Hampi after the rains"
dek: "One sentence that tells the reader what they get."
section: india            # india | international | culture | road-trips | videos | data-stories | inner-journeys
destinations: [rajasthan] # file names from src/content/destinations (optional)
published: 2026-11-02     # leave out until it goes live (the page shows [Date])
readTime: 8
hero:
  image: "../../assets/images/your-photo.jpg"   # put the photo in src/assets/images
  alt: "Describe what is in the photo"
  caption: "Village, place and what is happening."
  credit: "Photographer name"   # optional; shown under the image only if you add it
sponsored: false          # true shows a clear "Sponsored" label and note
tags: ["Hampi", "Monsoon"]
sources:                  # shown under the story
  - title: "Publisher, Report name"
    url: "https://example.org/report.pdf"
corrections:              # dated corrections log, shown on the page
  - date: 2026-11-05
    note: "Corrected the opening hours of the museum."
---

Body text in Markdown. Use `##` for section headings.

<PullQuote>A line worth pulling out.</PullQuote>
```

Inner Journeys stories (`section: inner-journeys`) also take `topic` (yoga | meditation | wellness) and `healthNote`;
see `docs/inner-journeys-editorial-plan.md`.

Optional fields: `shortTitle`, `kind` (`field-guide` or `data-story` for those layouts), `label` (eyebrow,
e.g. "Kerala · Field guide"), `updated`, `glance` (At a glance sidebar), `faqs`, `opener`, `next`, `draft: true`.
The build rejects a story with a missing required field, so mistakes show up before anything is published.

Components you can use in a story body: `PullQuote`, `StatRow` + `StatTile`, `MethodBox`, and the charts
`DistrictVisits`, `VisitsIndex`, `SeasonRainfall`.

Destinations live in `src/content/destinations/*.md`, resources in `src/content/resources/*.md`.

## Update the Theyyam calendar

Festival records live in `src/content/theyyam/`. Use one JSON file per shrine festival and season. Keep the filename stable so date changes preserve existing links. Record the Gregorian dates as YYYY-MM-DD and add the Malayalam dates if the notice gives them. Use the dates on which the Theyyams take place, and note the wider programme separately. Enter a ritual after midnight under the following date, with its time in 24-hour IST.

Set `publishLead` to true to share a well-sourced date before the committee confirms it. Link to the sources; visitor access can remain unknown. Draft leads stay in the development preview. Add an `approval` object after the committee or its designated contact confirms the dates, visitor access and permission to list. It needs `checkedOn`, `credit` (a public attribution) and `visitors` (`welcome`, `ask-first` or `restricted`). Keep private contacts out of the repository.

Set `mapArea` when you can match the shrine to an approximate area on the local map. Add `directionsUrl` for a checked Google Maps link. Otherwise, readers get a Google Maps search for the full shrine name and locality. Include visitor notes when the committee approves them.

For a date change or cancellation, update `status` to `changed` or `cancelled` and add a dated note in `changes`. Leave the existing file in place so its link continues to explain the change. The kavu and correction forms send submissions to the editor for review.

## Numbers and charts

Every figure on the site comes from a file in `src/data/` that carries `source`, `url` and `retrieved`.
Derived figures (shares, the 2019 = 100 index, "about 42 times", rainfall shares) are computed at build
time in `src/lib/data.ts`; never type them into copy. In MDX, import them:

```mdx
import { keralaText as k } from "@/lib/data";

Kannur and Kasaragod took {k.northDomesticShare} of domestic visits.
```

`tests/unit/data.test.ts` checks that district figures add up to the Kerala totals and that every derived
figure matches the boards. A data file with a `todo` field (still to be replaced or confirmed) blocks the
production build.

Charts (`src/components/charts/`) are static inline SVG: one axis, accent plus muted greys, the validated
series pair `#1b8d68` / `#c2512b`, marks 24 px or thinner with a 4 px rounded data end, hover and
keyboard tooltips (focus the chart, then use the arrow keys), `role="img"` with a full-sentence label,
"View as table" and a source line. A narrow layout takes over below 520 px so labels stay readable at 340 px.

## Forms

All nine forms post to `/api/forms/<name>` and also work without JavaScript. Each one has inline errors,
success and failure states, a privacy line, a honeypot, a minimum fill time and a per-IP rate limit
(5 sends per 10 minutes per form). The limit is shared across servers through Upstash Redis when its
variables are set (free tier), and falls back to a per-server count otherwise. Nothing personal is ever
put in a URL.

| Form | Goes to |
|---|---|
| Sanchari Letter, Season calendar | MailerLite, as an *unconfirmed* subscriber (double opt-in), tagged by group |
| Resource gate | Resend emails the file to the reader; MailerLite only if they tick the box |
| Kavu date | Email to the editor, subject `[Held for review]`; never published automatically |
| Corrections | Email to the editor, tagged with the story URL |
| Contact, resource request, suggest a place, collaboration | Email to the editor |

**Test mode is the default.** Unless `FORMS_MODE=live`, MailerLite is not called and editor mail goes to
Resend's test inbox (`delivered@resend.dev`), or is only logged when no Resend key is set. See `.env.example`.

## Placeholders

Unresolved content is marked `TODO(content)` in code; the `<Todo>` component carries the marker into the
page as an HTML comment. `scripts/check-placeholders.mjs` runs after every build and lists every
`TODO(content)` and every `[bracketed placeholder]` in rendered pages, plus `todo` fields in `src/data`.
Production builds (and any local `npm run build`) fail while anything is listed; Vercel preview builds and CI
only report.

## URLs

Story URLs (`/blog/:slug`), destination and resource URLs are unchanged from the previous site. Retired
pages redirect with 301s (`src/lib/redirects.mjs`): the old section pages go to the matching Stories
filter, `/travel-guides`, `/search` and `/start-here` go to `/stories`, `/airplane-mode` goes to `/`.
`/feed.xml` still serves the feed (also at `/rss.xml`).

## Deployment

Step-by-step owner setup: `docs/vercel-setup.md`.

Vercel, framework preset Astro, build command `npm run build`. Set the environment variables from
`.env.example`. `vercel.json` sets security headers and a strict Content-Security-Policy; the only
third-party origins allowed are Google Analytics'.

Form messages go to contact@soulsanchari.com (override with `EDITOR_EMAIL`).

## Analytics

Google Analytics 4, switched on by setting `PUBLIC_GA_MEASUREMENT_ID` (e.g. `G-XXXXXXXXXX`) in Vercel. It is
consent-gated: a small banner asks first, nothing is requested from Google until the reader chooses
"Allow analytics", and "Cookie settings" in the footer lets them change their mind (which also removes the
`_ga` cookies). Advertising features and Google signals are off. The only custom event is `form_submit` with
the form's name, never its contents. `tests/e2e/analytics.spec.ts` checks all of this.

## Lighthouse

CI runs Lighthouse CI (`lighthouserc.cjs`, Google's open-source `@lhci/cli`) on the built site: mobile, three
runs per template, failing below 90 for Performance, Accessibility or SEO. Reports are attached to the CI run.
Locally: `npm run build:preview && npx @lhci/cli@0.15.1 autorun`.
