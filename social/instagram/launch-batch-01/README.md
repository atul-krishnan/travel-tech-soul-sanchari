# Soul Sanchari Instagram Launch Batch 01

This folder contains the first ready-to-post Instagram launch batch for `@soul.sanchari`.

## Batch Strategy

The first grid should make the page feel immediately relevant:

1. Introduce the brand promise.
2. Prove usefulness with practical, save-worthy guides.
3. Show the culture/history point of view.
4. Tie posts back to pages already live on `soulsanchari.com`.

## Posting Order

1. `01-brand-introduction`
2. `02-mahabaleshwar-monsoon`
3. `03-indian-forts-context`
4. `04-motorcycle-monsoon-checklist`
5. `05-first-international-trips`
6. `06-kerala-temple-theyyam-etiquette`
7. `07-founder-philosophy`
8. `08-save-worthy-resources`
9. `09-coming-soon`

## Export Specs

- Size: `1080x1350`
- Format: PNG
- Account: `@soul.sanchari`
- Brand palette: ivory, ink, forest, rust, brass, clay, mist
- Source images: existing site imagery in `public/images`

## Files

- `posts.mjs`: editable post copy, slide copy, captions, hashtags and article URLs
- `render.mjs`: local renderer for Instagram PNG exports
- `captions.md`: generated caption handoff after rendering
- `exports/`: generated ready-to-post folders

Run:

```bash
node social/instagram/launch-batch-01/render.mjs
```

Each post export folder includes:

- PNG slide files
- `caption.txt`
- `alt-text.txt`

## Canva Option

There is no direct Canva integration in this workspace. If you want Canva editing, upload the exported PNGs as-is or use the slide copy in `posts.mjs` to recreate the template manually.
