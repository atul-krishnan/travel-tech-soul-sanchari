import type { MetadataRoute } from "next";
import { articles, categories, destinations, resourceGuides, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/start-here",
    "/destinations",
    "/airplane-mode",
    "/resources",
    "/collaborate",
    "/saved",
    "/privacy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.domain}${route}`,
      lastModified: new Date("2026-06-04"),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...categories.map((category) => ({
      url: `${site.domain}${category.href}`,
      lastModified: new Date("2026-06-04"),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...destinations.map((destination) => ({
      url: `${site.domain}/destinations/${destination.slug}`,
      lastModified: new Date("2026-06-04"),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...articles.map((article) => ({
      url: `${site.domain}/blog/${article.slug}`,
      lastModified: new Date(article.publishedAt),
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
