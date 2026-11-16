# Dev Deepawali: images

## What is wired in

| File in `src/assets/images/` | Source | Used by |
| --- | --- | --- |
| `dev-deepawali-ghat-lights-crowd.jpg` | original photo (wide, lit towers and crowd) | Field guide hero |
| `dev-deepawali-diya-patterns-from-boat.jpg` | original photo (lamp patterns seen from a boat) | Data story card |
| `ganga-gulls-from-boat-sunrise.jpg` | original photo (gulls from a boat at sunrise) | "Where to watch" hero |
| `plan-dev-deepawali-trip-desk.jpg` | AI image (Veo) | Trip planner hero |
| `dev-deepawali-diyas-ghat-steps.jpg` | Wikimedia Commons photo by Goutam1962 (see `docs/image-credits.md`) | Etiquette hero |
| `varanasi-ghats-dawn-boats.jpg` | Wikimedia Commons photo by Schwiki (see `docs/image-credits.md`) | Varanasi destination hero |

The one AI image left (the trip-planner desk) was trimmed at the bottom edge to remove the generator's corner mark. Its page labels it
`credit: "Illustration, generated with AI"`, matching the other AI images on the site. The original photos carry no
credit line. The destination page does not show a credit line.

## Not used

Two original photos are not wired in: an evening torch aarti at dusk (looks like Haridwar) and priests on platforms at a
riverside aarti with hills behind. They could anchor a separate "Ganga aarti compared: Varanasi, Haridwar, Rishikesh"
guide once their locations are confirmed.

## Prompts used (for regenerating or adding images)

Shared style block, appended to every prompt:

> Photorealistic editorial travel photograph look, cinematic but natural, shot on a 35 mm lens, soft natural or
> lamplight, gentle depth of field, warm earthy palette of ivory, forest green, rust and brass, calm and unhurried
> mood, authentic Indian setting and details, modest everyday clothing, people (if any) small in the frame, seen from
> behind or in soft silhouette, correct anatomy. Wide 16:9 composition with space at the top for a headline overlay.

Shared negative prompt:

> text, letters, words, readable signage, fake script, watermark, logo, brand names, deity statues or sacred icons as
> props, caricature, selfies, neon, cartoon style, oversaturated colours, distorted hands, extra fingers, warped faces,
> identifiable real people, fireworks as the main subject, scenes that look like another country.

Output: landscape 16:9, at least 1600 x 900 px, JPG, quality about 85. Keep the main subject inside the central 70 per
cent of the frame.

**Trip planner.** A travel-planning flat lay on a wooden table in warm evening light: a printed paper map of a river
city, a small brass oil lamp (diya) lit at the corner, a train ticket and a pen, a folded cotton scarf, a notebook with
no readable writing. In the blurred background, the glow of lamps along a river bank at dusk.

**Etiquette.** Stone ghat steps leading down to a river at twilight, rows of small lit clay lamps placed neatly on the
steps, a few people seen from behind sitting quietly and a pair of sandals left at the edge, the river reflecting the
lamplight. No faces visible, no crowd, calm and respectful mood.

**Varanasi hub.** A wide view of the Varanasi river front at dawn from the water: a line of old ghats with stepped
stone, wooden rowing boats at anchor, soft mist on the river, warm first light on the buildings. No people in focus.

## How to wire an image in

1. Save the file in `src/assets/images/`.
2. In the story file under `src/content/stories/`, change only the `hero:` block: `image`, `alt`, `caption`, and
   `credit: "Illustration, generated with AI"` for AI images.
3. Run `npm run build:preview`. It must finish with `check-placeholders: ... pages clean`.
