# SEO action plan

From the audit of 28 October 2026 (score 75/100). Source: `claude-seo/soulsanchari.com-audit/WEBSITE-FIXES-HANDOFF.md`.

## Done in code (28 October 2026)

| Item | What changed |
| --- | --- |
| 1.1 `/blog` 404 | 301 to `/stories` (`src/lib/redirects.mjs`) |
| 1.2 Competing posts | Dev Deepawali, Theyyam and first-trip clusters: distinct titles, spokes link early to one pillar, pillars link back. The first-international-trips hub now has a reading list and comparison table |
| 1.3 Hub and homepage titles | `seoTitle` / `seoDescription` on destinations; H1 shows the same words; site name added only when the title fits in 60 characters |
| 2.1 Titles and descriptions | 25 post `seoTitle`s, 9 post, 6 resource and 2 page descriptions. `scripts/check-seo.mjs` fails the build if an indexable page breaks the limits |
| 2.2 Structured data | Breadcrumbs end in the page title; one Person entity for the editor on /about; desk bylines credit the Organization; Article `@id`, `inLanguage`, `ImageObject`; 512px logo; OG images are JPEG, not AVIF |
| 2.3 Sitemap | `lastmod` on every URL from content dates (`src/lib/sitemap.mjs`) |
| 2.4 Video embeds | `video` frontmatter, click-to-load `youtube-nocookie` facade, `VideoObject`, CSP opened only for the YouTube player and thumbnails |
| 2.5 Reporting box | `reporting` frontmatter and box; pre-filled only where the text already says we did not visit |
| 2.6 Template slugs | Renamed to `/blog/how-to-research-an-indian-destination` with a 301; `video-story-template-road-trip` is noindex, follow and out of the sitemap |
| 3.1 (part) | Posts tagged to every hub they cover; posts link to their planning tools |
| 3.2 (part) | Northeast India, Maharashtra, Mahabaleshwar and Dubai hubs filled out from facts already on the site |
| 3.3 | `/llms.txt`, generated from the collections |
| 3.4 (part) | Speculation-rules prefetch. The card `sizes=` change was skipped because the gain is negligible |

## TODO(atul): only you can supply these

1. **Profile URLs:** your own Instagram, YouTube and LinkedIn go in `editorProfiles` in `src/lib/site.ts`. They become `sameAs` on your Person entity.
2. **YouTube episodes:** for each video post, add the video ID, upload date and length to its frontmatter:
   ```yaml
   video:
     youtubeId: "xxxxxxxxxxx"
     uploadDate: 2026-06-12
     duration: "PT9M5S"
   ```
   Posts: `video-western-ghats-monsoon-ride`, `video-kannur-theyyam-night`, `video-ladakh-first-days-acclimatisation`, `video-first-international-thailand-confidence`, `video-goa-beyond-beaches-heritage-day`, `video-story-template-road-trip`. Leave out any episode that isn't published yet.
3. **Desk bylines:** tell me which of the 15 "Soul Sanchari desk" posts you wrote, and I'll change those to `author: "Atul Krishnan"`. The health-adjacent ones (`does-meditation-work-for-anxiety-and-depression`, `mental-health-and-retreats-what-they-can-and-cannot-do`) most need a named author or reviewer.
4. **Reporting box:** for every post, add `reporting:` with `visited: true/false`, plus `visitedWhen` and `hosted`/`hostedBy` where they apply. Only Hornbill and Parassinikkadavu are filled in. The audit said `where-to-watch-dev-deepawali-varanasi` wasn't visited, but its text only says that about three quieter ghats, so please confirm.
5. **Kerala hub H1:** "Kerala, in the season of the Gods." doesn't match the new title, "Kerala Travel Guide: Theyyam, Temples, Backwaters". Keep it as a brand line, or change it?
6. **/resources description** says the tools were "tested on real trips". Keep it only if that's true.
7. **On-the-ground detail:** for the guides to places you've been, add a paragraph of real detail (dates, conditions, costs, what surprised you).
8. **Photos:** replace the 26 AI-illustration heroes with your own photos, credited `Photo: Atul Krishnan`, starting with Theyyam, Kerala and Varanasi.

## Not code: settings and outreach

- **Deploy first.** Dev Deepawali is on 24 November 2026, so the Varanasi cluster needs to be indexed within the next two weeks.
- **Search Console and Bing:** confirm the domain property, submit `sitemap-index.xml`, and request indexing for `/blog/dev-deepawali-varanasi-guide`, `/destinations/varanasi` and the Theyyam posts.
- **Vercel domains:** send `http://soulsanchari.com` straight to `https://www.soulsanchari.com` (one hop). The `vercel.json` rule can't fix the http → https hop.
- **After deploy:** check that `curl -sI https://www.soulsanchari.com/blog` returns 301 to `/stories`. Run a post, a destination page and /about through the Rich Results Test.
- **Links and brand:** pitch the Kerala and Varanasi data stories to travel journalists, take part in r/IndiaTravel and Theyyam communities, and link the site from every YouTube description. Consider renaming `@thetravelcodebyatul` to match Soul Sanchari.
- **Publishing pace:** 2–3 posts a week rather than batches, and change `updated` only for real revisions, since it now drives the sitemap `lastmod`.
- **Re-audit** about four weeks after deploying: `/seo audit https://www.soulsanchari.com`.

## Still to do in code (next session)

1. **In-body links (3.1):** 3–6 contextual links per post to the pillar, the hub and resources. The three clusters and the hubs are done; the other ~45 posts need individual editing.
2. **Resource pages (3.2):** each has "When to use it" and "Stories that use it", so a separate "how to use this" section is low priority.
3. **Coorg and Rajasthan hubs** list one story each. Fixing that needs new posts, not tags.
