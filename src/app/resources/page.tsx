import type { Metadata } from "next";
import Link from "next/link";
import { BookmarkButton } from "@/components/bookmark-button";
import { NewsletterForm } from "@/components/newsletter-form";
import { PageHero } from "@/components/page-hero";
import { SavedLibrary } from "@/components/saved-library";
import { resources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Travel resources from Soul Sanchari: monsoon packing, motorcycle prep, fort etiquette, budgets, documents, and creator field notes.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Useful tools for better prepared journeys."
        text="A lightweight launch resource library for packing, planning, safety, cultural etiquette, and creator workflows."
        image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Notebook and travel planning workspace"
      />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <div key={resource} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase text-rust">
                Download-ready idea
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink">{resource}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/65">
                Create this as a PDF, checklist, email freebie, or guide upgrade after launch.
              </p>
              <div className="mt-5">
                <BookmarkButton
                  item={{
                    id: `resource:${resource}`,
                    title: resource,
                    href: "/resources",
                    type: "resource",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <SavedLibrary />
          <NewsletterForm source="resources" leadMagnet="Monsoon Road Trip Packing Checklist" />
        </div>
        <div className="mt-12 rounded-lg bg-forest p-8 text-ivory">
          <h2 className="font-serif text-4xl">Founder note</h2>
          <p className="mt-4 max-w-3xl leading-8 text-ivory/75">
            V1 resources are intentionally simple placeholders. Convert the strongest
            ones into newsletter lead magnets after the first 10-15 published stories.
          </p>
          <Link
            href="/collaborate"
            className="mt-6 inline-flex rounded-full bg-brass px-5 py-3 text-sm font-bold text-ink"
          >
            Partner on a resource
          </Link>
        </div>
      </section>
    </>
  );
}
