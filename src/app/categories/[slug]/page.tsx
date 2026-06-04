import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHero } from "@/components/page-hero";
import { categories, getArticlesByCategory, site, type CategorySlug } from "@/lib/content";

type Props = {
  params: Promise<{ slug: CategorySlug }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) return {};

  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: `/categories/${slug}` },
    openGraph: {
      title: `${category.title} stories`,
      description: category.description,
      url: `${site.domain}/categories/${slug}`,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  if (category.href !== `/categories/${slug}`) {
    redirect(category.href);
  }

  const categoryArticles = getArticlesByCategory(slug);

  return (
    <>
      <div className="mx-auto max-w-7xl px-5 pt-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: category.title, href: `/categories/${slug}` },
          ]}
        />
      </div>
      <PageHero eyebrow="Category" title={category.title} text={category.description} />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categoryArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}

