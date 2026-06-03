import type { Metadata } from "next";
import { ListingPage } from "@/components/listing-page";
import { getArticlesByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "International Travel",
  description:
    "International travel guides for Indian travellers, with first-trip ideas, visa notes, budgets, culture, and planning context.",
  alternates: { canonical: "/international" },
};

export default function InternationalPage() {
  return (
    <ListingPage
      eyebrow="International travel"
      title="First trips abroad, planned from India with clarity."
      text="Practical international travel coverage for Indian travellers who want comfort, culture, realistic budgets, and fewer surprises."
      image="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1600&q=80"
      articles={getArticlesByCategory("international-travel")}
    />
  );
}

