import type { MetadataRoute } from "next";
import { articles, categories, destinations, resourceGuides, site } from "@/lib/content";

// The freshest content date on the site. Static routes (home, listing pages)
// re-render whenever content changes, so this is an honest lastModified for
// them — unlike a hardcoded date that goes stale.
const latestContentDate = new Date(
  Math.max(
    ...articles.map((article) =>
      new Date(article.updatedAt ?? article.publishedAt).getTime()
    ),
    ...resourceGuides.map((resource) => new Date(resource.updatedAt).getTime())
  )
);

export default function sitemap(): MetadataRoute.Sitemap {
  // `/saved` and `/search` are intentionally absent: both are noindexed
  // client-side utility pages, and a sitemap should never list URLs that
  // robots meta tells crawlers not to index.
  const staticRoutes = [
    "",
    "/about",
    "/start-here",
    "/destinations",
    "/airplane-mode",
    "/resources",
    "/collaborate",
    "/privacy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.domain}${route}`,
      lastModified: latestContentDate,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...categories.map((category) => ({
      url: `${site.domain}${category.href}`,
      lastModified: latestContentDate,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...destinations.map((destination) => ({
      url: `${site.domain}/destinations/${destination.slug}`,
      lastModified: latestContentDate,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...articles.map((article) => ({
      url: `${site.domain}/blog/${article.slug}`,
      lastModified: new Date(article.updatedAt ?? article.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...resourceGuides.map((resource) => ({
      url: `${site.domain}/resources/${resource.slug}`,
      lastModified: new Date(resource.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
