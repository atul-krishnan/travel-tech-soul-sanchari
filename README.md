# Soul Sanchari

Soul Sanchari is a V1 travel-content website for Indian travel, cultural history, road trips, motorcycle and monsoon journeys, and international travel for Indian travellers.

Core idea: **Travel deeper into roads, cultures and stories.**

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Local typed content files
- Vercel-ready routing, metadata, sitemap, and robots.txt

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Content Model

Primary content lives in `src/lib/content.ts`.

Use it to update:

- Brand metadata and domain
- Navigation categories
- Destination pages
- Article cards and article pages
- Resources

## Add a New Article

1. Open `src/lib/content.ts`.
2. Add a new object to the `articles` array.
3. Use a unique `slug`.
4. Choose an existing category slug:
   - `india-travel`
   - `international-travel`
   - `culture-history`
   - `road-trips`
   - `travel-guides`
   - `videos`
5. Add `destination` if the article should appear on a destination page.
6. Add the body under `sections`.

The article will automatically appear at `/blog/article-slug`, in category pages, in sitemap generation, and on destination pages if connected.

## Add a Destination

1. Open `src/lib/content.ts`.
2. Add a destination object to `destinations`.
3. Use a unique `slug`.
4. Add the same slug to any related article under `destination`.

The destination page will automatically appear at `/destinations/destination-slug`.

## Update Website Copy

- Homepage: `src/app/page.tsx`
- About: `src/app/about/page.tsx`
- Start Here: `src/app/start-here/page.tsx`
- Contact / Collaborate: `src/app/collaborate/page.tsx`
- Footer: `src/components/footer.tsx`
- Header navigation: `src/components/header.tsx`

## SEO

Included in V1:

- Clean URLs
- Per-page metadata
- Open Graph metadata
- Article JSON-LD
- Sitemap at `/sitemap.xml`
- Robots at `/robots.txt`
- Internal links across articles, categories, destinations, resources, and collaboration
- Mobile-first layouts
- Next.js image optimization for remote travel imagery
- Article route maps through embeddable map URLs
- Save/bookmark controls using local browser storage
- Newsletter capture components for the Sanchari Letter
- Article metadata for difficulty, terrain, best vehicle, and lead magnets

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, create a new project from the repo.
3. Framework preset should be `Next.js`.
4. Build command: `npm run build`.
5. Output directory: leave default.
6. Add the custom domain `soulsanchari.com`.
7. Add the recommended Vercel DNS records for the apex domain and `www`.
8. After DNS verifies, set `soulsanchari.com` as the primary domain.

## Improve After Launch

- Replace placeholder remote imagery with owned photography.
- Add newsletter capture once the first lead magnet is ready.
- Replace the V1 local newsletter form with a real provider integration.
- Replace generic map embeds with custom Google My Maps or Mapbox route maps.
- Add YouTube embeds to video articles.
- Publish 2-4 high-quality articles per month.
- Build downloadable PDF guides for top destinations.
- Add affiliate links only after publishing trustworthy gear and stay recommendations.
- Add analytics after launch, such as Vercel Analytics or Plausible.
- Create a lightweight editorial calendar.

## V1 Feature Notes

The newsletter and saved-guide features are intentionally lightweight:

- Newsletter submissions currently store a local confirmation in the browser. Connect a provider such as Beehiiv, Buttondown, ConvertKit, Mailchimp, or a Vercel API route before launch.
- Saved articles and resources use `localStorage`, so users do not need accounts in V1.
- Route maps use embeddable map URLs inside article data. Replace each `route.embedUrl` in `src/lib/content.ts` with a custom My Maps or Mapbox embed when those route assets are ready.
