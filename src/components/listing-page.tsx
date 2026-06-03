import { ArticleCard } from "./article-card";
import { PageHero } from "./page-hero";
import type { Article } from "@/lib/content";

type ListingPageProps = {
  eyebrow: string;
  title: string;
  text: string;
  articles: Article[];
  image?: string;
};

export function ListingPage({ eyebrow, title, text, articles, image }: ListingPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} text={text} image={image} />
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}

