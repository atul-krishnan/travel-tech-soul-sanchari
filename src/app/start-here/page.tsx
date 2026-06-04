import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { PageHero } from "@/components/page-hero";
import { articles, categories, resourceGuides } from "@/lib/content";

export const metadata: Metadata = {
  title: "Start Here",
  description:
    "Start exploring Soul Sanchari through India travel, culture and history, road trips, travel guides, videos, and first international trips.",
  alternates: { canonical: "/start-here" },
};

const visitorPaths = [
  {
    source: "From Instagram or WhatsApp",
    title: "I need a weekend trip from my city.",
    problem: "You want one realistic route, not ten half-planned options.",
    href: "/road-trips",
    action: "Compare road trips",
  },
  {
    source: "From Google search",
    title: "I am planning my first international trip.",
    problem: "You need visa clarity, INR budgets, food comfort, and a first-day plan.",
    href: "/blog/first-international-trips-for-indian-travellers",
    action: "Start abroad planning",
  },
  {
    source: "From a reel or route video",
    title: "I ride or drive and need safety notes.",
    problem: "You need terrain, weather, turn-back rules, and packing checks before the route.",
    href: "/blog/motorcycle-monsoon-travel-checklist",
    action: "Check ride readiness",
  },
  {
    source: "From culture/history search",
    title: "I want to understand the place respectfully.",
    problem: "You want context, etiquette, local rhythm, and better questions to carry.",
    href: "/culture-history",
    action: "Read culture guides",
  },
  {
    source: "From planning panic",
    title: "I need checklists before I book.",
    problem: "You want documents, budgets, packing, permits, and etiquette in one place.",
    href: "/resources",
    action: "Use resources",
  },
  {
    source: "From brand referral",
    title: "I want to partner on travel stories.",
    problem: "You need to know the format, fit, proof, and contact path quickly.",
    href: "/collaborate",
    action: "View collaboration fit",
  },
];

export default function StartHerePage() {
  return (
    <>
      <PageHero
        eyebrow="Start here"
        title="Choose a path into deeper travel."
        text="Begin with the strongest launch stories, then move into destination hubs, road-trip routes, cultural history, and guide templates."
        image="/images/sahyadri-monsoon-road.jpg"
        imageAlt="Wet Sahyadri ghat road curving through monsoon hills"
      />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-14">
          <p className="text-xs font-bold uppercase text-rust">Choose by purpose</p>
          <h2 className="mt-3 max-w-4xl font-serif text-5xl leading-none text-ink">
            Start where your travel problem actually begins.
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visitorPaths.map((path) => (
              <Link
                key={path.title}
                href={path.href}
                className="rounded-lg border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-xs font-bold uppercase text-rust">{path.source}</p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-ink">{path.title}</h2>
                <p className="mt-3 text-sm leading-7 text-ink/65">{path.problem}</p>
                <p className="mt-5 text-sm font-bold text-forest">{path.action}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={category.href}
              className="rounded-lg border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="text-xs font-bold uppercase text-rust">
                Explore
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink">{category.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/65">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="rounded-lg bg-forest p-8 text-ivory md:p-10">
          <p className="text-xs font-bold uppercase text-brass">Planning shelf</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Use the practical guides when you are closer to booking.
          </h2>
          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {resourceGuides.slice(0, 6).map((resource) => (
              <Link
                key={resource.slug}
                href={`/resources/${resource.slug}`}
                className="rounded-lg border border-ivory/15 bg-ivory/8 p-4 text-sm font-bold text-ivory transition hover:bg-ivory hover:text-forest"
              >
                {resource.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-mist/70 px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-5xl text-ink">Recommended first reads</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 6).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
