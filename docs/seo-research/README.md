# SEO research: keyword map (December 2026)

This is Phase 1 of the keyword plan: find what people search for, map it to pages, then build and rewrite against the map.

| File | What it is |
| --- | --- |
| `keyword-map.csv` | 34 target pages: the keyword each one targets, evidence, the change to make, priority, Trends index |
| `trends.md` | Google Trends relative interest (theyyam = 100) and seasonality |
| `search-console-baseline-2026-12-09.md` | 90-day Search Console numbers to measure against, including the Generative AI features report |
| `autocomplete/*.txt` | 842 real Google autocomplete phrases (India, English) for each cluster, with off-topic ones removed |
| `keyword-seeds.md` | Seed terms per cluster |

## What the data says

1. **We already show up in AI answers:** 1,790 impressions in Google's AI features over 90 days. The Parassinikkadavu, Varanasi-numbers and where-to-meditate pages are cited most.
2. **Spelling costs us.** People search "parassini**k**adavu" (one k) and "**Mysore** style". Our titles say "Parassini**kk**adavu" and "Mysuru". Those two pages hold 1,900 impressions at positions 6–50.
3. **Several pages sit just off page one** (positions 5–20): baoris, vipassana 10-day course, Sri Lanka from India, Srinagar–Pahalgam distance. Putting a direct answer in the first lines is the cheapest gain.
4. **Theyyam demand is date- and place-shaped.** Searches look like "theyyam today in kannur", "theyyam calendar january 2027 kannur", "kasaragod theyyam calendar 2026", "theyyam this weekend", plus "<deity> theyyam story/date". The calendar answers all of these, but on one URL with JavaScript views, so Google sees a single page.
5. **Festival URLs carry the year,** so a shrine's ranking resets every season. Stable per-shrine URLs would keep it.

## Volumes: Trends, Search Console and autocomplete

We decided not to use Keyword Planner, because it needs a payment method on a Google Ads account. Volume signals come from three free sources instead:

- **Google Trends** (`trends.md`): relative interest on one scale (theyyam = 100), plus seasonality. It fills the `trends_index` column of `keyword-map.csv`.
- **Search Console** (`search-console-baseline-2026-12-09.md`): real impressions and positions for queries we already appear for.
- **Autocomplete** (`autocomplete/`): which long-tail phrasings people actually type. These are often too small for Trends to show.

## Still to check

- **Theyyam calendar queries in Search Console.** The calendar went live on 8 December, and the today, month and district pages are newer still. Check their queries from early January.
- **Re-run Trends each September** before the Theyyam season, to time the content refresh.
