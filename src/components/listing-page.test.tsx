import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { ListingPage } from "./listing-page";
import type { Article } from "@/lib/content";

vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock("./bookmark-button", () => ({
  BookmarkButton: () => <button type="button">Save</button>,
}));

vi.mock("./page-hero", () => ({
  PageHero: () => <div data-testid="page-hero" />,
}));

vi.mock("./article-card", () => ({
  ArticleCard: ({ article }: { article: Article }) => (
    <div data-testid="article-card">{article.title}</div>
  ),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const makeArticle = (n: number): Article => ({
  slug: `article-${n}`,
  title: `Article ${n}`,
  dek: "A short description.",
  category: "india-travel",
  region: "India",
  publishedAt: "2026-06-01",
  readingTime: "5 min read",
  image: "/images/test.jpg",
  imageAlt: "Test image",
  tags: ["test"],
  sections: [{ heading: "Intro", body: ["Body text."] }],
});

describe("ListingPage", () => {
  it("renders the page-hero component", () => {
    render(
      <ListingPage
        eyebrow="India"
        title="India Travel"
        text="Routes and stories."
        articles={[]}
      />
    );
    expect(screen.getByTestId("page-hero")).toBeInTheDocument();
  });

  it("renders one article-card per article", () => {
    const articles = [makeArticle(1), makeArticle(2), makeArticle(3)];
    render(
      <ListingPage
        eyebrow="India"
        title="India Travel"
        text="Routes and stories."
        articles={articles}
      />
    );
    expect(screen.getAllByTestId("article-card")).toHaveLength(3);
  });

  it("renders the correct article titles", () => {
    const articles = [makeArticle(1), makeArticle(2)];
    render(
      <ListingPage
        eyebrow="India"
        title="India Travel"
        text="Routes and stories."
        articles={articles}
      />
    );
    expect(screen.getByText("Article 1")).toBeInTheDocument();
    expect(screen.getByText("Article 2")).toBeInTheDocument();
  });

  it("renders no article-cards when articles is empty", () => {
    render(
      <ListingPage
        eyebrow="India"
        title="India Travel"
        text="Routes and stories."
        articles={[]}
      />
    );
    expect(screen.queryAllByTestId("article-card")).toHaveLength(0);
  });
});
