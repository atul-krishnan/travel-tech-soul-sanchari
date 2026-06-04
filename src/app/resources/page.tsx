import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { PageHero } from "@/components/page-hero";
import { SavedLibrary } from "@/components/saved-library";
import { articles, resourceGuides } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Travel resources from Soul Sanchari: monsoon packing, motorcycle prep, fort etiquette, budgets, documents, and creator field notes.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Useful tools for better prepared journeys."
        text="A lightweight launch resource library for packing, planning, safety, cultural etiquette, and creator workflows."
        image="/images/travel-planning-desk.jpg"
        imageAlt="Notebook, map, compass and phone arranged for Indian travel planning"
      />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-10 grid gap-5 md:grid-cols-3">
          {[
            ["Ready guides", `${resourceGuides.length} practical resources`],
            ["Best use", "Pack, budget, document, and travel with context"],
            ["Privacy", "Save resources locally without creating an account"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase text-rust">{label}</p>
              <p className="mt-2 font-serif text-2xl leading-tight text-ink">{value}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resourceGuides.map((resource) => (
            <article key={resource.slug} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase text-rust">
                {resource.category} / {resource.status === "ready" ? "Ready" : "Draft"}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink">{resource.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/65">
                {resource.deck}
              </p>
              <Link
                href={`/resources/${resource.slug}`}
                className="mt-5 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-bold text-ivory transition hover:bg-rust"
              >
                Open resource
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <SavedLibrary />
          <NewsletterForm source="resources" leadMagnet="Monsoon Road Trip Packing Checklist" />
        </div>
        <div className="mt-12 rounded-lg bg-forest p-8 text-ivory">
          <h2 className="font-serif text-4xl">A note on these guides</h2>
          <p className="mt-4 max-w-3xl leading-8 text-ivory/75">
            Each guide is built from real trips, then refined as we travel more of
            the routes ourselves. If your brand or destination would like to help
            shape one, we would love to hear from you.
          </p>
          <Link
            href="/collaborate"
            className="mt-6 inline-flex rounded-full bg-brass px-5 py-3 text-sm font-bold text-ink"
          >
            Partner on a guide
          </Link>
        </div>
      </section>
      <section className="bg-mist/70 px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase text-rust">Where to start</p>
          <h2 className="mt-3 max-w-4xl font-serif text-5xl leading-none text-ink">
            Pair each resource with a story that shows when it matters.
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
