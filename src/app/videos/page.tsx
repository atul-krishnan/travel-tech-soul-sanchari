import type { Metadata } from "next";
import { ListingPage } from "@/components/listing-page";
import { getArticlesByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Video companion articles for Soul Sanchari road trips, travel stories, cultural explainers, and YouTube journeys.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  return (
    <ListingPage
      eyebrow="Videos"
      title="Video stories that become useful travel articles."
      text="Companion posts for route diaries, YouTube chapters, behind-the-scenes notes, gear lists, and deeper destination context."
      image="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80"
      articles={getArticlesByCategory("videos")}
    />
  );
}

