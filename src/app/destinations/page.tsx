import type { Metadata } from "next";
import { DestinationCard } from "@/components/destination-card";
import { PageHero } from "@/components/page-hero";
import { destinations } from "@/lib/content";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Destination hubs for Mahabaleshwar, Maharashtra, Rajasthan, and first international trips for Indian travellers.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Destination hubs"
        title="Places collected by season, road and story."
        text="Each hub gathers articles, guides, road notes, cultural context, and future video companions."
        image="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Large mountain valley landscape"
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {destinations.map((destination) => (
          <DestinationCard key={destination.slug} destination={destination} />
        ))}
      </section>
    </>
  );
}

