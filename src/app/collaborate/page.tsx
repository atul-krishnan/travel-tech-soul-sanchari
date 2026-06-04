import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact & Collaborate",
  description:
    "Collaborate with Soul Sanchari on sponsored travel stories, tourism board campaigns, hotel partnerships, gear reviews, and YouTube/blog packages.",
  alternates: { canonical: "/collaborate" },
};

const offers = [
  "Sponsored travel stories and destination features",
  "Tourism board and cultural route campaigns",
  "Hotel, homestay, retreat, and experiential stay partnerships",
  "Travel gear recommendations and field-tested reviews",
  "YouTube video companion articles and route pages",
  "Digital travel guide and newsletter integrations",
];

export default function CollaboratePage() {
  return (
    <>
      <PageHero
        eyebrow="Contact / Collaborate"
        title="Partner on travel stories with depth and practical value."
        text="Soul Sanchari is built for premium, trustworthy travel content across India, culture, road trips, monsoon journeys, and first international travel."
        image="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Camera used for travel storytelling"
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase text-rust">
            Collaboration menu
          </p>
          <h2 className="mt-3 font-serif text-5xl leading-none text-ink">
            Clear formats for brands and destinations.
          </h2>
          <p className="mt-5 leading-8 text-ink/65">
            Email: <Link className="font-bold text-rust" href={`mailto:${site.email}`}>{site.email}</Link>
          </p>
          <div className="mt-6">
            <p className="text-xs font-bold uppercase text-rust">See the work</p>
            <SocialLinks variant="dark" className="mt-3" />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {offers.map((offer) => (
            <div key={offer} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
              <h3 className="font-serif text-2xl text-ink">{offer}</h3>
              <p className="mt-3 text-sm leading-7 text-ink/65">
                Best for cinematic storytelling, useful search content, social distribution,
                and long-lived destination pages.
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-mist/70 px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-5xl text-ink">Brand fit</h2>
          <p className="mt-5 text-lg leading-9 text-ink/70">
            Soul Sanchari is a fit for partners who care about Indian travellers,
            cultural respect, road journeys, practical planning, and slower travel
            stories. We do not publish generic listicles or shallow placements.
          </p>
        </div>
      </section>
    </>
  );
}

