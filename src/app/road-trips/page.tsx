import type { Metadata } from "next";
import { ListingPage } from "@/components/listing-page";
import { getArticlesByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Road Trips",
  description:
    "Road-trip and motorcycle journey stories across Maharashtra, the Western Ghats, monsoon routes, forts, and coastal roads.",
  alternates: { canonical: "/road-trips" },
};

export default function RoadTripsPage() {
  return (
    <ListingPage
      eyebrow="Road trips"
      title="Routes for cars, motorcycles, rain and slow discovery."
      text="Road-trip notes with terrain, timing, fuel stops, monsoon warnings, and enough context to make the road meaningful."
      image="/images/sahyadri-monsoon-road.jpg"
      articles={getArticlesByCategory("road-trips")}
    />
  );
}
