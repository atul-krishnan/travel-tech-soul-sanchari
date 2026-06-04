import type { MetadataRoute } from "next";
import { articles, categories, destinations, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticContentPages = [
    "/about",
    "/start-here",
    "/destinations",
    "/resources",
    "/collaborate",
    "/saved",
    "/privacy",
  ];

  return [
    {
      url: site.domain,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...staticContentPages.map((route) => ({
      url: `${site.domain}${route}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...categories.map((category) => ({
      url: `${site.domain}${category.href}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...destinations.map((destination) => ({
      url: `${site.domain}/destinations/${destination.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...articles.map((article) => ({
      url: `${site.domain}/blog/${article.slug}`,
      lastModified: new Date(article.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
