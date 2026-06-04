import { describe, it, expect, vi } from "vitest";
import { generateStaticParams, generateMetadata } from "./page";
import { destinations, site } from "@/lib/content";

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

describe("generateStaticParams (destinations)", () => {
  it("returns one params object per destination", () => {
    const params = generateStaticParams();
    expect(params).toHaveLength(destinations.length);
  });

  it("every returned slug matches a known destination", () => {
    const knownSlugs = destinations.map((d) => d.slug);
    generateStaticParams().forEach((p) =>
      expect(knownSlugs).toContain(p.slug)
    );
  });
});

describe("generateMetadata (destinations)", () => {
  it("returns title and description for a known destination slug", async () => {
    const dest = destinations[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: dest.slug }),
    });
    expect(meta.title).toBe(dest.title);
    expect(meta.description).toBe(dest.description);
  });

  it("returns an empty object for an unknown slug", async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "unknown-destination" }),
    });
    expect(meta).toEqual({});
  });

  it("sets the canonical URL to /destinations/<slug>", async () => {
    const dest = destinations[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: dest.slug }),
    });
    expect(meta.alternates?.canonical).toBe(`/destinations/${dest.slug}`);
  });

  it("includes the full destination URL in openGraph", async () => {
    const dest = destinations[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: dest.slug }),
    });
    const og = meta.openGraph as { url?: string };
    expect(og?.url).toBe(`${site.domain}/destinations/${dest.slug}`);
  });

  it("includes an openGraph image for the destination", async () => {
    const dest = destinations[0];
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: dest.slug }),
    });
    const images = (meta.openGraph as { images?: unknown[] })?.images;
    expect(images).toBeDefined();
    expect((images ?? []).length).toBeGreaterThan(0);
  });
});
