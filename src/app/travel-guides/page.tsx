import type { Metadata } from "next";
import { ListingPage } from "@/components/listing-page";
import { getArticlesByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Travel Guides",
  description:
    "Travel guide templates and practical destination guides for India travel, road trips, culture, and international planning.",
  alternates: { canonical: "/travel-guides" },
};

export default function TravelGuidesPage() {
  return (
    <ListingPage
      eyebrow="Travel guides"
      title="Practical guides that balance story and planning."
      text="Clear, reusable guides for Indian destinations — when to go, how to reach, what to do, where to stay, and what it will cost."
      image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
      articles={getArticlesByCategory("travel-guides")}
    />
  );
}

