import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import { BookmarkButton } from "@/components/bookmark-button";
import { PageHero } from "@/components/page-hero";
import { articles, getResourceGuide, resourceGuides, site } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return resourceGuides.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceGuide(slug);
  if (!resource) return {};

  return {
    title: resource.title,
    description: resource.deck,
    alternates: { canonical: `/resources/${resource.slug}` },
    openGraph: {
      title: resource.title,
      description: resource.deck,
      url: `${site.domain}/resources/${resource.slug}`,
      type: "article",
    },
  };
}

export default async function ResourceGuidePage({ params }: Props) {
  const { slug } = await params;
  const resource = getResourceGuide(slug);
  if (!resource) notFound();

  const related = articles.filter((article) =>
    resource.relatedArticleSlugs.includes(article.slug),
  );

  return (
    <>
      <PageHero
        eyebrow={`${resource.category} resource`}
        title={resource.title}
        text={resource.deck}
        image="/images/travel-planning-desk.jpg"
        imageAlt="Notebook, map, compass and phone arranged for Indian travel planning"
      />
      <article className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[minmax(0,760px)_300px] lg:px-8">
        <div>
          <div className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase text-rust">How to use this</p>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-ink">
              {resource.bestFor}
            </h2>
            <p className="mt-4 text-sm leading-7 text-ink/68">{resource.timeToUse}</p>
            <div className="mt-5">
              <BookmarkButton
                item={{
                  id: `resource:${resource.slug}`,
                  title: resource.title,
                  href: `/resources/${resource.slug}`,
                  type: "resource",
                }}
              />
            </div>
          </div>

          <div className="mt-8 grid gap-6">
            {resource.sections.map((section) => (
              <section key={section.heading} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
                <h2 className="font-serif text-3xl leading-tight text-ink">{section.heading}</h2>
                <ul className="mt-5 grid gap-3 text-base leading-7 text-ink/72">
                  {section.items.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <aside className="h-fit lg:sticky lg:top-28">
          <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-rust">Resource details</p>
            <dl className="mt-4 grid gap-4 text-sm">
              <div>
                <dt className="font-bold text-forest">Status</dt>
                <dd className="mt-1 text-ink/68">{resource.status === "ready" ? "Ready to use" : "Draft"}</dd>
              </div>
              <div>
                <dt className="font-bold text-forest">Updated</dt>
                <dd className="mt-1 text-ink/68">{resource.updatedAt}</dd>
              </div>
              <div>
                <dt className="font-bold text-forest">Category</dt>
                <dd className="mt-1 text-ink/68">{resource.category}</dd>
              </div>
            </dl>
            <Link
              href="/resources"
              className="mt-6 inline-flex text-sm font-bold text-rust"
            >
              Back to all resources
            </Link>
          </div>
        </aside>
      </article>

      {related.length ? (
        <section className="bg-mist/70 px-5 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-bold uppercase text-rust">Related stories</p>
            <h2 className="mt-3 font-serif text-5xl leading-none text-ink">
              Use this resource with field notes.
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
