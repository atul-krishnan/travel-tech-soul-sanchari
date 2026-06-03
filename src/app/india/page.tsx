import type { Metadata } from "next";
import { ListingPage } from "@/components/listing-page";
import { getArticlesByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "India Travel",
  description:
    "India travel stories and guides from Soul Sanchari, covering Mahabaleshwar, Maharashtra, monsoon travel, forts, and cultural journeys.",
  alternates: { canonical: "/india" },
};

export default function IndiaPage() {
  return (
    <ListingPage
      eyebrow="India travel"
      title="Indian journeys shaped by season, culture and road."
      text="Guides and field notes for monsoon hills, historic places, weekend escapes, and deeper cultural travel across India."
      image="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80"
      articles={getArticlesByCategory("india-travel")}
    />
  );
}

