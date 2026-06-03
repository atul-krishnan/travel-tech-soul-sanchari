import type { Metadata } from "next";
import { ListingPage } from "@/components/listing-page";
import { getArticlesByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Travel Guides",
  description:
    "Travel guide templates and practical destination guides for India travel, road trips, culture, and international planning.",
};

export default function TravelGuidesPage() {
  return (
    <ListingPage
      eyebrow="Travel guides"
      title="Practical guides with story, structure and search intent."
      text="Templates and destination guide formats for useful, rankable, maintainable travel content."
      image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
      articles={getArticlesByCategory("travel-guides")}
    />
  );
}

