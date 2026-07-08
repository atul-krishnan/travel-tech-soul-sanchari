import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/content";
import { getCategory } from "@/lib/content";
import { BookmarkButton } from "./bookmark-button";

type ArticleCardProps = {
  article: Article;
  large?: boolean;
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function ArticleCard({ article, large = false }: ArticleCardProps) {
  const category = getCategory(article.category);

  return (
    <article className="group overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <Link href={`/blog/${article.slug}`} className="block">
          <div className={large ? "relative aspect-[16/10]" : "relative aspect-[4/3]"}>
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              sizes={large ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
        </Link>
        <div className="absolute right-3 top-3">
          <BookmarkButton
            item={{
              id: `article:${article.slug}`,
              title: article.title,
              href: `/blog/${article.slug}`,
              type: "article",
            }}
          />
        </div>
      </div>
      <div className="p-5 md:p-6">
        <Link href={`/blog/${article.slug}`} className="block">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-rust">
            <span>{category?.title}</span>
            <span className="text-ink/25">/</span>
            <span>{article.readingTime}</span>
            {article.difficulty ? (
              <>
                <span className="text-ink/25">/</span>
                <span>{article.difficulty}</span>
              </>
            ) : null}
          </div>
          <h3 className="mt-3 font-serif text-2xl leading-tight text-ink">
            {article.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-ink/75">{article.dek}</p>
          {article.bestSeason || article.terrain || article.bestVehicle ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {article.bestSeason ? (
                <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-forest">
                  Best: {article.bestSeason}
                </span>
              ) : null}
              {article.terrain ? (
                <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-forest">
                  {article.terrain}
                </span>
              ) : null}
            </div>
          ) : null}
          <div className="mt-4 flex items-center justify-between gap-2 text-xs text-ink/45">
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            <span className="font-semibold text-forest">Read the story</span>
          </div>
        </Link>
      </div>
    </article>
  );
}
