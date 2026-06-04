import { describe, it, expect, vi } from "vitest";
import { generateStaticParams, generateMetadata } from "./page";
import { articles, site } from "@/lib/content";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element -- test mock for next/image
    <img src={src} alt={alt} />
  ),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
  }: {
    href: string;
    children: React.ReactNode;
  }) => <a href={href}>{children}</a>,
}));

describe("generateStaticParams (blog)", () => {
  it("returns one params object per article", () => {
    const params = generateStaticParams();
    expect(params).toHaveLength(articles.length);
  });

  it("every entry has a non-empty slug string", () => {
    generateStaticParams().forEach((p) => {
      expect(typeof p.slug).toBe("string");
      expect(p.slug.length).toBeGreaterThan(0);
    });
  });

  it("includes every article slug", () => {
    const returned = generateStaticParams().map((p) => p.slug);
    articles.forEach((a) => expect(returned).toContain(a.slug));
  });
});

describe("generateMetadata (blog)", () => {
  it("returns title and description for a known slug", async () => {
    const article = articles[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: article.slug }),
    });
    expect(meta.title).toBe(article.title);
    expect(meta.description).toBe(article.dek);
  });

  it("returns an empty object for an unknown slug", async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "no-such-article" }),
    });
    expect(meta).toEqual({});
  });

  it("sets the canonical URL to /blog/<slug>", async () => {
    const article = articles[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: article.slug }),
    });
    expect(meta.alternates?.canonical).toBe(`/blog/${article.slug}`);
  });

  it("includes the full article URL in openGraph", async () => {
    const article = articles[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: article.slug }),
    });
    const og = meta.openGraph as { url?: string };
    expect(og?.url).toBe(`${site.domain}/blog/${article.slug}`);
  });

  it("sets openGraph type to article", async () => {
    const article = articles[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: article.slug }),
    });
    const og = meta.openGraph as { type?: string };
    expect(og?.type).toBe("article");
  });

  it("includes twitter card metadata", async () => {
    const article = articles[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: article.slug }),
    });
    const twitter = meta.twitter as { card?: string; title?: string };
    expect(twitter?.card).toBe("summary_large_image");
    expect(twitter?.title).toBe(article.title);
  });
});
