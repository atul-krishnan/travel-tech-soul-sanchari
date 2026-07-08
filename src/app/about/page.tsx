import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SocialLinks } from "@/components/social-links";
import { founderProfile, site, socialProfileUrls } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Soul Sanchari, a premium Indian travel-content brand for roads, cultures, history, and deeper travel stories.",
  alternates: { canonical: "/about" },
};

// Person structured data for the founder. Articles credit him as author, so
// this gives search engines a canonical page to resolve that author against.
const founderJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: founderProfile.name,
  url: `${site.domain}/about`,
  jobTitle: founderProfile.role,
  worksFor: {
    "@type": "Organization",
    name: site.name,
    url: site.domain,
  },
  ...(socialProfileUrls.length ? { sameAs: socialProfileUrls } : {}),
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderJsonLd) }}
      />
      <PageHero
        eyebrow="About the brand"
        title="A travel journal for roads, cultures and stories that stay."
        text="Soul Sanchari is built for Indian travellers who want to understand a place, not just pass through it."
        image="/images/cultural-travel-street.jpg"
        imageAlt="Travellers walking respectfully through an Indian heritage town lane"
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase text-rust">
            Brand promise
          </p>
          <h2 className="mt-3 font-serif text-5xl leading-none text-ink">
            Travel deeper into roads, cultures and stories.
          </h2>
        </div>
        <div className="prose-ss">
          <p>
            Soul Sanchari is a travel-content brand focused on Indian travel,
            Indian cultural travel, cultural history, road trips, motorcycle
            journeys, monsoon travel, and international travel for Indian
            travellers.
          </p>
          <p>
            The tone is cinematic but useful: warm visuals, practical planning,
            and respect for the places being covered. A destination is not a
            backdrop here. It is geography, memory, food, language, road
            conditions, weather, people, and time.
          </p>
          <p>
            The site is intentionally simple: stories, destination hubs, route
            guides, video companions, and a place to collaborate. The focus stays
            on the writing and the journeys behind it, not on clutter.
          </p>
          <Link href="/collaborate">Work with Soul Sanchari</Link>
        </div>
      </section>
      <section className="bg-mist/70 px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-lg bg-forest p-8 text-ivory">
            <p className="text-xs font-bold uppercase text-brass">About the founder</p>
            <h2 className="mt-3 font-serif text-5xl leading-none">{founderProfile.name}</h2>
            <p className="mt-3 text-sm font-bold text-ivory/78">{founderProfile.role}</p>
            <p className="mt-6 text-base leading-8 text-ivory/72">
              {founderProfile.philosophy}
            </p>
            <div className="mt-7">
              <p className="text-xs font-bold uppercase text-brass">Follow the journeys</p>
              <SocialLinks variant="light" className="mt-3" />
            </div>
          </div>
          <div className="grid gap-6">
            {founderProfile.bio.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-9 text-ink/72">
                {paragraph}
              </p>
            ))}
            <div className="grid gap-3 sm:grid-cols-2">
              {founderProfile.values.map((value) => (
                <div key={value} className="rounded-lg border border-black/10 bg-white p-5 text-sm font-bold text-forest shadow-sm">
                  {value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
