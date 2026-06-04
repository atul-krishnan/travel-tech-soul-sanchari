import { describe, it, expect, vi } from "vitest";
import { generateStaticParams, generateMetadata } from "./page";
import { categories, site } from "@/lib/content";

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

describe("generateStaticParams (categories)", () => {
  it("returns one params object per category", () => {
    const params = generateStaticParams();
    expect(params).toHaveLength(categories.length);
  });

  it("every returned slug matches a known category", () => {
    const knownSlugs = categories.map((c) => c.slug);
    generateStaticParams().forEach((p) =>
      expect(knownSlugs).toContain(p.slug)
    );
  });
});

describe("generateMetadata (categories)", () => {
  it("returns title and description for a known category slug", async () => {
    const category = categories[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: category.slug }),
    });
    expect(meta.title).toBe(category.title);
    expect(meta.description).toBe(category.description);
  });

  it("returns an empty object for an unknown slug", async () => {
    const meta = await generateMetadata({
      // @ts-expect-error intentional invalid input
      params: Promise.resolve({ slug: "nonexistent-category" }),
    });
    expect(meta).toEqual({});
  });

  it("sets the canonical URL to /categories/<slug>", async () => {
    const category = categories[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: category.slug }),
    });
    expect(meta.alternates?.canonical).toBe(`/categories/${category.slug}`);
  });

  it("includes the full category URL in openGraph", async () => {
    const category = categories[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: category.slug }),
    });
    const og = meta.openGraph as { url?: string };
    expect(og?.url).toBe(`${site.domain}/categories/${category.slug}`);
  });
});
