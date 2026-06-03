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
      image="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80"
      articles={getArticlesByCategory("road-trips")}
    />
  );
}

