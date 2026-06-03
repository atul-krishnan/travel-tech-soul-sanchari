import type { Metadata } from "next";
import { ListingPage } from "@/components/listing-page";
import { getArticlesByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Culture & History",
  description:
    "Cultural history travel stories from India, including forts, living traditions, heritage etiquette, and context-rich travel writing.",
  alternates: { canonical: "/culture-history" },
};

export default function CultureHistoryPage() {
  return (
    <ListingPage
      eyebrow="Culture & history"
      title="Travel writing that treats culture as living context."
      text="Stories about forts, heritage, rituals, memory, architecture, and the responsibilities of travelling through cultural places."
      image="/images/maharashtra-fort.jpg"
      articles={getArticlesByCategory("culture-history")}
    />
  );
}
