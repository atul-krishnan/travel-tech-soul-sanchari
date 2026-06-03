import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import { PageHero } from "@/components/page-hero";
import { destinations, getArticlesByDestination, getDestination, site } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return {};

  return {
    title: destination.title,
    description: destination.description,
    alternates: { canonical: `/destinations/${slug}` },
    openGraph: {
      title: `${destination.title} travel stories`,
      description: destination.description,
      url: `${site.domain}/destinations/${slug}`,
      images: [{ url: destination.image, alt: destination.imageAlt }],
    },
  };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  const related = getArticlesByDestination(slug);

  return (
    <>
      <PageHero
        eyebrow={destination.eyebrow}
        title={destination.title}
        text={destination.description}
        image={destination.image}
        imageAlt={destination.imageAlt}
      />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {destination.highlights.map((highlight) => (
            <div key={highlight} className="rounded-lg border border-black/10 bg-white p-5">
              <p className="text-sm font-bold text-forest">{highlight}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-12 font-serif text-5xl text-ink">Stories from {destination.title}</h2>
        {related.length ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p className="mt-5 max-w-2xl leading-8 text-ink/65">
            This destination hub is ready for future field notes, photo essays, and route guides.
          </p>
        )}
      </section>
    </>
  );
}

