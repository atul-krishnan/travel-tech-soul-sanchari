import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticlePlan } from "@/components/article-plan";
import { ArticleCard } from "@/components/article-card";
import { BookmarkButton } from "@/components/bookmark-button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContentIndex, contentAnchor } from "@/components/content-index";
import { FaqSection } from "@/components/faq";
import { NewsletterForm } from "@/components/newsletter-form";
import { ReadingControls } from "@/components/reading-controls";
import { RouteMap } from "@/components/route-map";
import { ShareButtons } from "@/components/share-buttons";
import {
  articles,
  founderProfile,
  getArticlePlanningSnapshot,
  getCategory,
  getRelatedArticles,
  getResourceGuideByTitle,
  site,
} from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.dek,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.dek,
      url: `${site.domain}/blog/${article.slug}`,
      publishedTime: article.publishedAt,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.dek,
      images: [article.image],
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const category = getCategory(article.category);
  const related = getRelatedArticles(article.slug, 3);
  const plan = getArticlePlanningSnapshot(article.slug);
  const companionResource = getResourceGuideByTitle(article.leadMagnet);
  const contentHeadings = [
    ...(plan ? ["Quick plan"] : []),
    ...article.sections.map((section) => section.heading),
    ...(article.route ? ["Route map"] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.dek,
    image: article.image,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: {
      "@type": "Person",
      name: founderProfile.name,
      url: `${site.domain}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: `${site.domain}/soul-sanchari-logo.png`,
      },
    },
    mainEntityOfPage: `${site.domain}/blog/${article.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-5 pt-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: category?.title ?? "Stories", href: category?.href ?? "/start-here" },
            { name: article.title, href: `/blog/${article.slug}` },
          ]}
        />
      </div>
      <article>
        <header className="bg-forest text-ivory">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div className="flex flex-col justify-center">
              <Link
                href={category?.href ?? "/start-here"}
                className="text-xs font-bold uppercase text-brass"
              >
                {category?.title}
              </Link>
              <h1 className="mt-4 font-serif text-5xl leading-[0.95] md:text-7xl">
                {article.title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-ivory/78">{article.dek}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-ivory/62">
                <span>{article.region}</span>
                <span>{article.readingTime}</span>
                {article.difficulty ? <span>Difficulty: {article.difficulty}</span> : null}
                <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {article.terrain ? (
                  <span className="rounded-full bg-ivory/10 px-3 py-2 text-xs font-bold text-ivory">
                    Terrain: {article.terrain}
                  </span>
                ) : null}
                {article.bestVehicle ? (
                  <span className="rounded-full bg-ivory/10 px-3 py-2 text-xs font-bold text-ivory">
                    Best vehicle: {article.bestVehicle}
                  </span>
                ) : null}
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                fetchPriority="high"
                loading="eager"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </header>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[minmax(0,760px)_280px] lg:px-8">
          <div className="prose-ss">
            <div className="not-prose mb-8 flex flex-wrap items-center gap-3">
              <BookmarkButton
                item={{
                  id: `article:${article.slug}`,
                  title: article.title,
                  href: `/blog/${article.slug}`,
                  type: "article",
                }}
              />
              <ShareButtons path={`/blog/${article.slug}`} title={article.title} />
              <ReadingControls />
            </div>
            <details className="not-prose mb-8 rounded-lg border border-black/10 bg-white p-5 shadow-sm lg:hidden">
              <summary className="cursor-pointer text-sm font-bold text-forest">
                Open guide index
              </summary>
              <div className="mt-4 grid gap-3 text-sm font-semibold text-forest">
                {contentHeadings.map((heading) => (
                  <a key={heading} href={`#${contentAnchor(heading)}`} className="hover:text-rust">
                    {heading}
                  </a>
                ))}
              </div>
            </details>
            <p className="text-xl font-medium text-ink">
              {article.dek}
            </p>
            {plan ? (
              <section id="quick-plan" className="not-prose mt-8">
                <ArticlePlan plan={plan} resource={companionResource} />
              </section>
            ) : null}
            {article.sections.map((section, index) => (
              <Fragment key={section.heading}>
                <section id={contentAnchor(section.heading)}>
                  <h2>{section.heading}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
                {/* Surface the companion resource early in the read, where
                    engagement is highest, instead of only at the end. */}
                {index === 0 && companionResource ? (
                  <aside className="not-prose my-10 rounded-lg border border-brass/40 bg-clay/50 p-6">
                    <p className="text-xs font-bold uppercase text-rust">
                      Free companion resource
                    </p>
                    <p className="mt-2 font-serif text-2xl leading-tight text-ink">
                      {companionResource.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-ink/75">
                      {companionResource.deck}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/resources/${companionResource.slug}`}
                        className="rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-ivory transition hover:bg-rust"
                      >
                        Open the guide
                      </Link>
                      <a href="#newsletter" className="text-sm font-semibold text-rust">
                        Or get it by email
                      </a>
                    </div>
                  </aside>
                ) : null}
              </Fragment>
            ))}
            {article.route ? <RouteMap route={article.route} /> : null}
            {article.faqs?.length ? <FaqSection faqs={article.faqs} /> : null}
            <section id="newsletter" className="not-prose mt-10">
              <NewsletterForm
                source={`article-${article.slug}`}
                leadMagnet={article.leadMagnet}
                compact
              />
            </section>
          </div>
          <aside className="hidden h-fit lg:sticky lg:top-28 lg:block">
            <ContentIndex headings={contentHeadings} />
            <div className="mt-5 rounded-lg border border-black/10 bg-white p-5 shadow-sm">
              <h2 className="font-serif text-2xl text-ink">Plan with context</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`${category?.href ?? "/start-here"}?tag=${encodeURIComponent(tag)}`}
                    className="rounded-full bg-brass/25 px-3 py-1 text-xs font-semibold text-forest transition hover:bg-brass/45"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
              <div className="mt-6 grid gap-3 text-sm font-semibold text-rust">
                <Link href="/destinations">Browse destinations</Link>
                <Link href="/resources">Use travel resources</Link>
                <Link href="/collaborate">Collaborate with Soul Sanchari</Link>
              </div>
            </div>
          </aside>
        </div>
      </article>
      {related.length ? (
        <section className="bg-mist/70 px-5 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-serif text-5xl text-ink">Related stories</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
