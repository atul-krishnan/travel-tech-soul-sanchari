import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { PageHero } from "@/components/page-hero";
import { articles, categories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Start Here",
  description:
    "Start exploring Soul Sanchari through India travel, culture and history, road trips, travel guides, videos, and first international trips.",
  alternates: { canonical: "/start-here" },
};

export default function StartHerePage() {
  return (
    <>
      <PageHero
        eyebrow="Start here"
        title="Choose a path into deeper travel."
        text="Begin with the strongest launch stories, then move into destination hubs, road-trip routes, cultural history, and guide templates."
        image="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Open road through mountains"
      />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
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

