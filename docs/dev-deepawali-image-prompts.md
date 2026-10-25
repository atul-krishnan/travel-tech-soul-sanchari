# Dev Deepawali: image hand-off

The Dev Deepawali pages currently use three of your own photographs. Three pages reuse a photo because there is no
matching original yet. This file lists which page uses which photo, what to confirm, and paste-ready prompts for the
AI images that would replace the reused ones.

## What is wired in now

| File in `src/assets/images/` | Source | Used by |
| --- | --- | --- |
| `dev-deepawali-ghat-lights-crowd.jpg` | your photo 2 (wide, lit towers and crowd) | Field guide hero, etiquette hero, Varanasi destination hero |
| `dev-deepawali-diya-patterns-from-boat.jpg` | your photo 1 (vertical, lamp patterns from a boat) | Trip planner hero, data story card |
| `ganga-gulls-from-boat-sunrise.jpg` | your photo 5 (gulls from a boat at sunrise) | "Where to watch" hero |

Your photos 3 (torch aarti at dusk) and 4 (priests on platforms at a riverside aarti) are **not used**: they do not look
like Varanasi Dev Deepawali, and a caption has to be right. See "Questions" below.

## Questions for you (alt text and captions depend on these)

1. Where and when were photos 1 and 2 taken (ghat, year)? The alt text and captions are deliberately generic
   ("a ghat on the Ganga") until you confirm.
2. Where were photos 3, 4 and 5 taken? Photo 3 looks like an evening aarti at Haridwar; 4 is a riverside aarti with
   hills behind. Photo 5 may be Varanasi or Prayagraj. If you confirm, photos 3 and 4 could anchor a separate
   "Ganga aarti compared: Varanasi, Haridwar, Rishikesh" guide.
3. Who should be credited? Credit is optional in the story frontmatter and only shows if `hero.credit` is set. Real
   photographs should carry a name (for example `credit: "Atul Krishnan"`); AI images must carry
   `credit: "Illustration, generated with AI"`.

## Shared style block (append to every prompt)

> Photorealistic editorial travel photograph look, cinematic but natural, shot on a 35 mm lens, soft natural or
> lamplight, gentle depth of field, warm earthy palette of ivory, forest green, rust and brass, calm and unhurried
> mood, authentic Indian setting and details, modest everyday clothing, people (if any) small in the frame, seen from
> behind or in soft silhouette, correct anatomy. Wide 16:9 composition with space at the top for a headline overlay.

## Shared negative prompt

> text, letters, words, readable signage, fake script, watermark, logo, brand names, deity statues or sacred icons as
> props, caricature, selfies, neon, cartoon style, oversaturated colours, distorted hands, extra fingers, warped faces,
> identifiable real people, fireworks as the main subject, scenes that look like another country.

Output for all: landscape 16:9, at least 1600 x 900 px, JPG, quality about 85. Keep the main subject inside the
central 70 per cent of the frame.

## 1. Trip planner hero (replaces the reused lamp-patterns photo)

**File name:** `plan-dev-deepawali-trip-desk.jpg`

> A travel-planning flat lay on a wooden table in warm evening light: a printed paper map of a river city, a small
> brass oil lamp (diya) lit at the corner, a train ticket and a pen, a folded cotton scarf, a notebook with no
> readable writing. Soft shadows, shallow depth of field. In the blurred background, the glow of lamps along a river
> bank at dusk.

**Alt text:** "A table with a paper map, a train ticket, a notebook and a lit brass lamp, with river-bank lights glowing in the background"

## 2. Etiquette hero (replaces the reused crowd photo)

**File name:** `dev-deepawali-etiquette-ghat-steps.jpg`

> Stone ghat steps leading down to a river at twilight, rows of small lit clay lamps placed neatly on the steps, a few
> people seen from behind sitting quietly and a pair of sandals left at the edge, the river reflecting the lamplight.
> No faces visible, no crowd, calm and respectful mood.

**Alt text:** "Stone ghat steps at twilight lined with small lit clay lamps, a few people seated quietly and a pair of sandals at the edge, the river reflecting the light"

## 3. Varanasi destination hero (optional)

**File name:** `varanasi-ghats-dawn-boats.jpg`

> A wide view of the Varanasi river front at dawn from the water: a line of old ghats with stepped stone, wooden
> rowing boats at anchor, soft mist on the river, warm first light on the buildings. No people in focus.

**Alt text:** "The stepped ghats of a riverside city at dawn, wooden boats at anchor on misty water"

## How to wire an image in

1. Save the file in `src/assets/images/`.
2. In the story file under `src/content/stories/`, change only the `hero:` block: `image`, `alt`, `caption`, and
   `credit: "Illustration, generated with AI"` for AI images.
3. Run `npm run build:preview`. It must finish with `check-placeholders: ... pages clean`.
