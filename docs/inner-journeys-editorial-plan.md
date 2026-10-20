# Inner Journeys: editorial plan

Section name: **Inner Journeys** (`section: inner-journeys`, hub at `/inner-journeys`).
Voice: reporter's voice, third person, sourced, careful with health claims.
Scope: yoga, meditation and wellness in India. Psychedelic and plant-medicine retreats are out of scope.

## Why it exists

Search interest in yoga, meditation and retreats is large and durable, and India is where most of the traditions
come from. The section builds topical authority, feeds the newsletter, and will later send readers to retreats run
by Verv (the planned venture). Until then it is editorial only: no retreat listings, no affiliate links.

## How to add an article

Add one MDX file to `src/content/stories/` with `section: inner-journeys` and `topic: yoga | meditation | wellness`.
It appears on the hub, on Stories, in the sitemap and in the RSS feed. For anything health-adjacent, set `healthNote`.
Numbers come from `src/data/inner-journeys.json` (each block has its own source, link and retrieval date) and are
formatted in `src/lib/data.ts` (`ijText`); do not type figures into copy.

## Article formula (SEO)

1. Title carries the search phrase; the dek doubles as the meta description (aim for 120 to 160 characters).
2. The first paragraph answers the question directly (bold), then the page expands.
3. H2s are written as the questions people search; add 3 to 4 `faqs` (they become FAQ structured data).
4. At least three internal links to sibling articles; link to destination pages where one exists.
5. A `glance` box, a `sources` list, and a MethodBox when the story uses data.
6. State the strength and the limits of the evidence. Never promise a cure.

## Published set (15)

Yoga: how to choose a yoga retreat; yoga in Rishikesh; Ashtanga in Mysuru; yoga styles explained; history of yoga.
Meditation: what is Vipassana; does meditation work for anxiety and depression; types of meditation compared;
silent retreats in India; where to meditate in India.
Wellness: pranayama for beginners; Ayurveda in Kerala; India's wellness travel boom; mental health and retreats;
ashram etiquette and packing list.

## Backlog (next 15)

Yoga: yoga teacher training in India (200-hour, what to check); yoga for back pain, what to expect; Iyengar in Pune;
Sivananda and Bihar School compared; yoga nidra explained.
Meditation: Dharamshala retreats for beginners; Tibetan Buddhist retreats in Ladakh and Himachal; meditation for
sleep, what the evidence says; Zen in India; mantra and japa explained.
Wellness: digital detox retreats in India; Ayurveda diet basics; sound and kirtan traditions; solo woman at an
ashram, practical safety; best season for retreats by region.

## Rules for health content

- Cite the study, survey or institution for every claim; say how strong the evidence is.
- Add a `healthNote` when a story touches the body or mind.
- Credit traditions and teachers. Avoid "hack" and "detox" framing.
- Have a qualified teacher or physician review practice-heavy pieces before they are promoted.
- Label sponsored or affiliate content clearly (see `monetization-plan.md`).

## Open items

- Figures marked as secondary in `inner-journeys.json` notes (NIMHANS treatment-gap range, Cochrane 2022 counts,
  Saper subgroup figures) should be checked against the primary documents.
- Hero images reuse existing AI illustrations; replace with photographs from visits where possible.
- Reviewer sign-off for yoga, pranayama and Ayurveda pieces.
