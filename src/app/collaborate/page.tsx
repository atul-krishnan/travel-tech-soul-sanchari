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

const proofPoints = [
  ["Audience lens", "Indian travellers planning roads, culture, monsoon routes, and first international trips."],
  ["Editorial style", "Long-lived guides, route notes, companion resources, and cinematic storytelling."],
  ["Brand guardrail", "No shallow listicles, hidden placements, or disrespectful cultural framing."],
];

const packages = [
  {
    title: "Destination story package",
    fit: "Tourism boards, regional campaigns, cultural routes, and seasonal destination pushes.",
    includes: "Hero article, route/context notes, practical resource tie-in, social cutdowns, and usage-ready excerpts.",
  },
  {
    title: "Stay and experience feature",
    fit: "Hotels, homestays, retreats, food walks, guides, and experiential stays.",
    includes: "Field-tested feature, photo-led narrative, who-it-suits section, nearby route ideas, and honest traveller notes.",
  },
  {
    title: "Video companion package",
    fit: "Brands and destinations that want YouTube or reel storytelling to become searchable planning content.",
    includes: "Video companion page, key stops, route warnings, timestamps, gear/context notes, and internal links.",
  },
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
          <p className="mt-2 leading-8 text-ink/65">
            WhatsApp:{" "}
            <a
              className="font-bold text-rust"
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.whatsapp.label}
            </a>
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
      <section className="bg-forest px-5 py-16 text-ivory lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase text-brass">Why partners come here</p>
          <h2 className="mt-3 max-w-4xl font-serif text-5xl leading-none">
            Built for travellers who want useful depth, not disposable mentions.
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {proofPoints.map(([label, text]) => (
              <div key={label} className="rounded-lg border border-ivory/12 bg-ivory/7 p-6">
                <h3 className="font-serif text-3xl leading-tight">{label}</h3>
                <p className="mt-3 text-sm leading-7 text-ivory/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <p className="text-xs font-bold uppercase text-rust">Partnership formats</p>
        <h2 className="mt-3 max-w-4xl font-serif text-5xl leading-none text-ink">
          Clear starting points before we scope the final brief.
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {packages.map((item) => (
            <article key={item.title} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
              <h3 className="font-serif text-3xl leading-tight text-ink">{item.title}</h3>
              <p className="mt-4 text-sm font-bold uppercase text-rust">Best fit</p>
              <p className="mt-2 text-sm leading-7 text-ink/66">{item.fit}</p>
              <p className="mt-4 text-sm font-bold uppercase text-rust">Includes</p>
              <p className="mt-2 text-sm leading-7 text-ink/66">{item.includes}</p>
            </article>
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
          <div className="mt-8 rounded-lg border border-black/10 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase text-rust">Best first email</p>
            <p className="mt-3 text-base leading-8 text-ink/70">
              Send the destination or product, intended travel dates, campaign goal,
              usage needs, deliverables you already have in mind, and whether local
              hosts or guides can support field access. We will reply with a scoped
              editorial fit and next questions.
            </p>
            <Link
              href={`mailto:${site.email}?subject=Soul%20Sanchari%20collaboration%20enquiry`}
              className="mt-5 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-bold text-ivory transition hover:bg-rust"
            >
              Email collaboration brief
            </Link>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-0 mt-3 inline-flex rounded-full border border-forest/25 px-5 py-3 text-sm font-bold text-forest transition hover:border-rust hover:text-rust sm:ml-3"
            >
              WhatsApp Soul Sanchari
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
