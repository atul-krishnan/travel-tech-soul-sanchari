# Inner Journeys: hero image prompts (hand-off for Antigravity)

Fifteen hero images, one per Inner Journeys article. Each article currently reuses an older illustration. This file
gives a paste-ready prompt, the new file name, and the exact frontmatter to change for each.

## Instructions for the agent

1. Generate **one image per section below** using its prompt, the shared style block and the shared negative prompt.
2. Output: **landscape 16:9, at least 1600 x 900 px, JPG, quality about 85**. Keep the main subject inside the central
   70 per cent of the frame, because cards and the article header crop the edges.
3. Save each file in `src/assets/images/` with the exact **File name** given. Do not overwrite or delete existing images:
   other stories still use them.
4. In the article file `src/content/stories/<slug>.mdx`, change **only the `hero:` block**:
   - `image:` to `"../../assets/images/<file name>"`
   - `alt:` and `caption:` to the text below, **edited if the generated image differs** (alt text must describe what is
     actually in the picture)
   - keep `credit: "Illustration, generated with AI"` unchanged
5. Check each image before wiring it in. Reject and regenerate if it has: readable text or fake script, logos,
   distorted hands or faces, a deity or sacred icon used as decoration, a recognisable real person, or a scene that
   looks like another country.
6. Run `npm run build`. It must finish with `check-placeholders: ... pages clean`. Then commit the new images and the
   15 edited `.mdx` files together on the current branch. Do not change any other file.

## Shared style block (append to every prompt)

> Photorealistic editorial travel photograph look, cinematic but natural, shot on a 35 mm lens, soft natural light,
> gentle depth of field, warm earthy palette of ivory, forest green, rust and brass, calm and unhurried mood,
> authentic Indian setting and details, modest everyday clothing, people (if any) small in the frame, seen from
> behind or in soft silhouette, correct anatomy. Wide 16:9 composition with space at the top for a headline overlay.

## Shared negative prompt

> text, letters, words, readable signage, fake script, watermark, logo, brand names, deity statues or sacred icons as
> props, caricature, cliché stock-photo yoga poses, exaggerated contortions, glowing auras, chakras, neon, cartoon
> style, oversaturated colours, distorted hands, extra fingers, warped faces, crowds, tourists taking selfies, Western
> studio interiors, snow-covered scenes unless stated, Himalayan peaks unless stated.

---

## YOGA

### 1. How to Choose a Yoga Retreat in India

- **Article:** `how-to-choose-a-yoga-retreat-in-india.mdx`
- **File name:** `yoga-retreat-choosing-veranda.jpg`
- **Prompt:** Early-morning veranda of a simple retreat centre in the Indian hills. A wooden table in the foreground holds
  a closed notebook, a steel tumbler of tea and a folded map. Two rolled yoga mats lean against a whitewashed pillar.
  Beyond the veranda, a quiet lawn and terraced hills in soft mist. No people. Calm, thoughtful, planning-a-trip feeling.
- **Alt:** `A retreat veranda at dawn with a notebook, a cup of tea and rolled yoga mats, looking over misty hills`
- **Caption:** `Choosing a retreat starts with questions: the teacher, the schedule, the setting.`

### 2. Yoga in Rishikesh: A First-Timer's Guide

- **Article:** `yoga-in-rishikesh-first-timer-guide.mdx`
- **File name:** `rishikesh-ganga-sunrise-yoga.jpg`
- **Prompt:** Sunrise over the Ganga where it leaves the foothills: a wide, pale green-blue river, forested hills on both
  banks, a slender suspension footbridge far in the distance, stone ghat steps in the foreground. On a riverside terrace
  three or four small figures in loose cotton clothes practise yoga on mats, seen from behind. Low mist on the water,
  golden light on the hills. Plain whitewashed ashram buildings, no signage.
- **Alt:** `Sunrise over the Ganga at the foot of the hills, with a footbridge in the distance and a few people practising yoga on a riverside terrace`
- **Caption:** `Morning practice above the Ganga, an illustration of the Rishikesh setting.`

### 3. Ashtanga Yoga in Mysuru

- **Article:** `ashtanga-yoga-in-mysuru-mysore-style-guide.mdx`
- **File name:** `mysuru-shala-morning-practice.jpg`
- **Prompt:** Interior of a bright, simple yoga shala in a South Indian city at first light. Polished wooden floor, tall
  open windows with white curtains, a frangipani tree and tiled roofs visible outside. Eight to ten mats set in neat
  rows, practitioners mid-practice at different stages (some standing, some folded forward), all small in the frame and
  seen from behind. A teacher in white walks between mats. Quiet, disciplined, individual practice in a shared room.
- **Alt:** `A sunlit yoga shala with rows of mats, students practising at their own pace and a teacher walking between them`
- **Caption:** `Mysore-style practice: the same sequence, at each student's own pace.`

### 4. Yoga Styles Explained

- **Article:** `yoga-styles-explained-hatha-iyengar-ashtanga-yin-and-more.mdx`
- **File name:** `yoga-styles-props-studio.jpg`
- **Prompt:** A calm, empty yoga studio in warm side light. In the foreground, a neat arrangement of props on a wooden
  floor: two wooden blocks, a cotton strap, a rolled bolster, a folded wool blanket and a rolled mat. A wall rope
  setup and wooden bench blurred behind. Window light with dust motes. No people. Conveys precision, variety and options.
- **Alt:** `Yoga blocks, a strap, a bolster and a folded blanket arranged on a wooden studio floor in warm light`
- **Caption:** `Props and pace differ between styles; the teacher matters more than the label.`

### 5. A Short History of Yoga

- **Article:** `history-of-yoga-patanjali-to-the-united-nations.mdx`
- **File name:** `yoga-history-palm-leaf-lamp.jpg`
- **Prompt:** A bundle of palm-leaf manuscripts tied with cord on a dark wooden table, beside a lit brass oil lamp and a
  small copper vessel. Behind, an old carved stone temple wall with abstract geometric relief, softly out of focus.
  Warm lamplight and window daylight. The manuscripts show only illegible, abstract marks, nothing readable. No figures.
- **Alt:** `Palm-leaf manuscripts beside a lit brass lamp in front of an old carved stone wall`
- **Caption:** `Yoga's written history stretches back more than two thousand years.`

---

## MEDITATION

### 6. What Is Vipassana? The 10-Day Course, Explained

- **Article:** `what-is-vipassana-10-day-course-explained.mdx`
- **File name:** `vipassana-hall-first-light.jpg`
- **Prompt:** A quiet meditation hall at first light. Rows of plain cushions on a clean floor, each with a folded
  shawl or blanket, about fifteen people seated in stillness, seen from behind. Large windows show misty green hills in
  blue-gold dawn light. Bare walls, no statues or decoration. Silent, disciplined, simple.
- **Alt:** `Rows of people sitting on cushions in a bare meditation hall at dawn, with misty hills in the windows`
- **Caption:** `A meditation hall at first light, the setting for a ten-day silent course.`

### 7. Does Meditation Work for Anxiety and Depression?

- **Article:** `does-meditation-work-for-anxiety-and-depression.mdx`
- **File name:** `meditation-still-lake-dawn.jpg`
- **Prompt:** A single person sitting cross-legged on a flat stone ledge at the edge of a still lake at dawn, seen from
  behind and small in the frame. Perfectly smooth water with faint mist, low forested hills opposite, pale pink and
  gold sky. A thin ripple pattern near the shore. Measured, calm, grounded; not mystical.
- **Alt:** `A person sitting on a stone ledge beside a still lake at dawn with mist over the water`
- **Caption:** `Research suggests meditation can help with anxiety and low mood, modestly.`

### 8. Types of Meditation Compared

- **Article:** `types-of-meditation-compared-vipassana-zen-tm-mindfulness.mdx`
- **File name:** `meditation-traditions-still-life.jpg`
- **Prompt:** A still life on a wooden floor in a quiet room: a round black cushion, a string of wooden prayer beads, a
  small bronze bell, a folded shawl and a closed notebook, arranged with space between them. A window behind looks on
  to green hills. Soft side light. No people, no statues, no symbols. Suggests several traditions without favouring one.
- **Alt:** `A round cushion, prayer beads, a small bronze bell and a folded shawl on a wooden floor beside a window`
- **Caption:** `Different traditions use different tools: breath, mantra, sitting, kindness.`

### 9. Silent Retreats in India

- **Article:** `silent-retreat-in-india-first-timer-guide.mdx`
- **File name:** `silent-retreat-walking-path.jpg`
- **Prompt:** A quiet gravel path through tall trees at a retreat centre in the early morning. A single person in plain
  clothes walks slowly along it, far from the camera and seen from behind, as in walking meditation. Low, simple
  whitewashed buildings among the trees. Soft mist and shafts of light. No phones, no signs.
- **Alt:** `A lone person walking slowly along a gravel path between trees at a retreat centre in morning mist`
- **Caption:** `Walking meditation between sittings on a silent retreat.`

### 10. Where to Meditate in India

- **Article:** `where-to-meditate-in-india-by-tradition.mdx`
- **File name:** `meditation-places-peepal-tree-dusk.jpg`
- **Prompt:** A large peepal tree with heart-shaped leaves growing beside a stone platform at dusk, strings of
  small coloured prayer flags among its branches. In the far background, the silhouette of a tall, tapering stone
  temple spire. A few small figures sit quietly on the platform, in silhouette. Warm amber light, deepening blue sky.
  Generic, not a copy of any one real temple.
- **Alt:** `A peepal tree with prayer flags beside a stone platform at dusk, with a temple spire in the distance`
- **Caption:** `India's meditation traditions are tied to places: pilgrim sites, monasteries and ashrams.`

---

## WELLNESS

### 11. Pranayama for Beginners

- **Article:** `pranayama-for-beginners-five-techniques.mdx`
- **File name:** `pranayama-seated-sunrise-terrace.jpg`
- **Prompt:** A person sitting cross-legged on a mat on a stone terrace at sunrise, seen from behind, hands resting on
  their knees, upright and relaxed. Beyond the terrace, a lake and low hills in layered mist. Warm light on their
  shoulders. Clean, simple composition with generous sky. Hands not visible in detail.
- **Alt:** `A person sitting upright on a mat on a terrace at sunrise, looking over a misty lake and hills`
- **Caption:** `Breathing practices begin with a quiet seat and an unhurried breath.`

### 12. Ayurveda in Kerala

- **Article:** `ayurveda-panchakarma-in-kerala-what-to-ask-before-you-book.mdx`
- **File name:** `ayurveda-kerala-treatment-room.jpg`
- **Prompt:** A traditional Kerala Ayurveda treatment room in daylight. A carved wooden treatment table with a raised
  rim, brass and clay bowls of herbal oils, bundles of dried herbs and leaves on a shelf, a banana leaf, a hanging
  brass lamp. Terracotta tiled roof and green palm foliage visible through an open wooden door. No people.
  Clean, calm, clinical-but-warm. Do not show nudity.
- **Alt:** `A traditional Kerala treatment room with a carved wooden table, bowls of herbal oil and dried herbs`
- **Caption:** `A Kerala treatment room: the quality of the physician matters more than the setting.`

### 13. India's Wellness Travel Boom

- **Article:** `indias-wellness-travel-boom-what-the-numbers-show.mdx`
- **File name:** `wellness-travel-hill-viewpoint.jpg`
- **Prompt:** A small backpack and a rolled yoga mat resting on a low stone wall at a hill viewpoint at sunrise. Below, a
  patchwork of tea terraces and a winding road in soft mist. Nobody in frame. Light, optimistic, travel-and-wellness
  feeling.
- **Alt:** `A backpack and rolled yoga mat on a stone wall above tea terraces in morning mist`
- **Caption:** `Most wellness trips are close to home.`

### 14. Mental Health and Retreats

- **Article:** `mental-health-and-retreats-what-they-can-and-cannot-do.mdx`
- **File name:** `mental-health-walk-and-talk.jpg`
- **Prompt:** Two people walking slowly side by side along a quiet lakeside path in soft afternoon light, seen from
  behind and small in the frame, in conversation. Trees, a still lake, a low bench in the distance. Hopeful, supportive,
  human; not isolated, not gloomy.
- **Alt:** `Two people walking together along a quiet lakeside path in soft light`
- **Caption:** `Support matters: a retreat can help, and so can someone to talk to.`

### 15. Ashram Stay Etiquette and Packing List

- **Article:** `ashram-stay-etiquette-and-packing-list.mdx`
- **File name:** `ashram-courtyard-sandals-at-door.jpg`
- **Prompt:** A whitewashed ashram courtyard in the morning. A row of pairs of sandals and slippers left neatly outside
  the open doorway of a simple hall, with swept stone floor and a tulsi plant in a raised planter in the foreground. Warm
  light, plain terracotta roof tiles, a few marigolds on the ground. No people, no idols or images inside the hall.
- **Alt:** `Pairs of sandals left neatly outside the doorway of an ashram hall beside a tulsi plant in a whitewashed courtyard`
- **Caption:** `Shoes off at the door: small courtesies matter at an ashram.`
