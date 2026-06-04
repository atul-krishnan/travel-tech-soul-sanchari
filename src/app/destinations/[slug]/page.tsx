import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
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
  const planningFacts = [
    { label: "Best time", value: destination.bestTime },
    { label: "How to reach", value: destination.howToReach },
    { label: "Getting around", value: destination.gettingAround },
    { label: "Rough budget", value: destination.budget },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));

  return (
    <>
      <div className="mx-auto max-w-7xl px-5 pt-4 pb-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Destinations", href: "/destinations" },
            { name: destination.title, href: `/destinations/${slug}` },
          ]}
        />
      </div>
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

        {planningFacts.length || destination.itinerary?.length ? (
          <div className="mt-12 rounded-lg border border-black/10 bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-bold uppercase text-rust">Plan your trip</p>
            <h2 className="mt-2 font-serif text-3xl text-ink">
              {destination.title} at a glance
            </h2>
            {planningFacts.length ? (
              <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                {planningFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-bold uppercase text-forest">{fact.label}</dt>
                    <dd className="mt-1 text-sm leading-7 text-ink/70">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {destination.itinerary?.length ? (
              <div className="mt-8">
                <h3 className="text-sm font-bold uppercase text-forest">Sample itinerary</h3>
                <ol className="mt-4 grid gap-3">
                  {destination.itinerary.map((step) => (
                    <li
                      key={step.day}
                      className="grid gap-1 rounded-lg bg-mist/60 px-4 py-3 sm:grid-cols-[120px_1fr] sm:gap-4"
                    >
                      <span className="text-sm font-bold text-forest">{step.day}</span>
                      <span className="text-sm leading-7 text-ink/70">{step.detail}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </div>
        ) : null}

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

