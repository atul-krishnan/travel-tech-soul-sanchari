import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { DestinationCard } from "@/components/destination-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { SectionHeading } from "@/components/section-heading";
import { articles, categories, destinations, founderProfile, site, upcomingArticleClusters } from "@/lib/content";

const featuredArticles = articles.filter((article) => article.featured);
const latestArticles = articles.filter((article) => !article.featured).slice(0, 3);

export default function Home() {
  return (
    <>
      <section className="relative min-h-[82vh] overflow-hidden bg-forest text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1800&q=85"
          alt="A cinematic green forest road through monsoon hills"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/75 to-transparent" />
        <div className="relative mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-center px-5 py-20 lg:px-8">
          <p className="text-xs font-bold uppercase text-brass">
            Indian travel, culture and roads
          </p>
          <h1 className="mt-5 max-w-5xl font-serif text-6xl leading-[0.9] md:text-8xl">
            {site.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-ivory/84">
            {site.tagline} A content-first travel brand for monsoon journeys,
            Indian cultural history, road trips, motorcycle routes, and first
            international adventures from India.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/start-here"
              className="rounded-full bg-brass px-6 py-3 text-sm font-bold text-ink transition hover:bg-ivory"
            >
              Start exploring
            </Link>
            <Link
              href="/destinations"
              className="rounded-full border border-ivory/45 px-6 py-3 text-sm font-bold text-ivory transition hover:bg-ivory hover:text-forest"
            >
              Browse destinations
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-5 py-14 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Cinematic", "Warm visuals, slower pacing, and narrative-led travel pages."],
            ["Cultural", "History, place memory, etiquette, and context before checklists."],
            ["Practical", "Routes, seasons, budgets, safety notes, and maintainable guides."],
          ].map(([title, text]) => (
            <div key={title} className="border-l border-rust/40 pl-5">
              <h2 className="font-serif text-3xl text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-ink/65">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <SectionHeading
          eyebrow="Featured stories"
          title="Start with monsoon roads, forts and first journeys abroad."
          text="These launch articles establish the editorial lanes Soul Sanchari can grow into: Indian seasons, cultural history, useful road-trip guidance, and international travel for Indian readers."
          href="/start-here"
          action="Read the editorial map"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <ArticleCard article={featuredArticles[0]} large />
          <div className="grid gap-6">
            {featuredArticles.slice(1).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="rounded-lg border border-black/10 bg-white p-7 shadow-sm">
          <p className="text-xs font-bold uppercase text-rust">Founder profile</p>
          <h2 className="mt-3 font-serif text-4xl leading-none text-ink">
            {founderProfile.name}
          </h2>
          <p className="mt-2 text-sm font-bold text-forest">{founderProfile.role}</p>
          <p className="mt-5 text-sm leading-7 text-ink/68">{founderProfile.philosophy}</p>
          <Link
            href="/about"
            className="mt-5 inline-flex text-sm font-bold text-rust"
          >
            Read the travel philosophy
          </Link>
        </div>
        <NewsletterForm source="homepage" />
      </section>

      <section className="bg-mist/70 px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Destinations"
            title="Destination pages built for depth, not just pins on a map."
            text="Each destination page can collect stories, guides, videos, route notes, and partner opportunities as the brand grows."
            href="/destinations"
            action="View all destinations"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination) => (
              <DestinationCard key={destination.slug} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase text-rust">
            Editorial sections
          </p>
          <h2 className="mt-3 font-serif text-5xl leading-none text-ink">
            A site architecture ready for search and storytelling.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={category.href}
              className="rounded-lg border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-serif text-2xl text-ink">{category.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ink/65">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-forest px-5 py-16 text-ivory lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase text-brass">
              Latest templates
            </p>
            <h2 className="mt-3 font-serif text-5xl leading-none">
              Publish fast today. Improve each guide after every trip.
            </h2>
            <p className="mt-5 text-base leading-8 text-ivory/70">
              V1 avoids heavy features and keeps momentum on the work that matters:
              searchable articles, destination hubs, route stories, video companions,
              and collaboration pages.
            </p>
          </div>
          <div className="grid gap-5">
            {latestArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="rounded-lg border border-ivory/12 bg-ivory/7 p-5 transition hover:bg-ivory/12"
              >
                <p className="text-xs font-bold uppercase text-brass">
                  {article.region}
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight">{article.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ivory/68">{article.dek}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <SectionHeading
          eyebrow="Next editorial clusters"
          title="The V1 map now points to the next stories."
          text="These planned clusters keep the brand focused on culture, monsoon routes, first international trips, and practical road guidance."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {upcomingArticleClusters.map((cluster) => (
            <div key={cluster.title} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
              <h3 className="font-serif text-3xl text-ink">{cluster.title}</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-7 text-ink/66">
                {cluster.ideas.map((idea) => (
                  <li key={idea}>- {idea}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="rounded-lg border border-black/10 bg-white p-8 shadow-sm md:p-12">
          <p className="text-xs font-bold uppercase text-rust">
            Work with Soul Sanchari
          </p>
          <h2 className="mt-3 max-w-4xl font-serif text-4xl leading-tight text-ink md:text-6xl">
            Premium travel stories for tourism boards, stays, brands and cultural journeys.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-ink/68">
            The V1 collaboration page is ready for sponsored travel stories,
            hotel and homestay partnerships, destination campaigns, gear reviews,
            and YouTube/blog packages.
          </p>
          <Link
            href="/collaborate"
            className="mt-7 inline-flex rounded-full bg-forest px-6 py-3 text-sm font-bold text-ivory transition hover:bg-rust"
          >
            See collaboration options
          </Link>
        </div>
      </section>
    </>
  );
}
