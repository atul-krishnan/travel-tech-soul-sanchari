import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { ArticleCard } from "./article-card";
import { getCategory } from "@/lib/content";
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

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const article: Article = {
  slug: "test-article",
  title: "Test Article Title",
  dek: "A short description of the article.",
  category: "india-travel",
  region: "Maharashtra, India",
  publishedAt: "2026-06-01",
  readingTime: "8 min read",
  image: "/images/test.jpg",
  imageAlt: "A test image",
  tags: ["test"],
  sections: [{ heading: "Intro", body: ["Some body text."] }],
};

const articleWithOptionals: Article = {
  ...article,
  slug: "test-article-opts",
  difficulty: "Moderate",
  bestSeason: "October to March",
  terrain: "Wet ghats",
};

describe("ArticleCard", () => {
  it("renders the article title", () => {
    render(<ArticleCard article={article} />);
    expect(screen.getByText("Test Article Title")).toBeInTheDocument();
  });

  it("renders the category label", () => {
    render(<ArticleCard article={article} />);
    const category = getCategory(article.category);
    expect(screen.getByText(category!.title)).toBeInTheDocument();
  });

  it("renders the readingTime", () => {
    render(<ArticleCard article={article} />);
    expect(screen.getByText("8 min read")).toBeInTheDocument();
  });

  it("has a link to /blog/[slug]", () => {
    render(<ArticleCard article={article} />);
    const links = screen.getAllByRole("link");
    const blogLinks = links.filter((l) => l.getAttribute("href") === "/blog/test-article");
    expect(blogLinks.length).toBeGreaterThan(0);
  });

  it("shows difficulty label when provided", () => {
    render(<ArticleCard article={articleWithOptionals} />);
    expect(screen.getByText("Moderate")).toBeInTheDocument();
  });

  it("shows bestSeason badge when provided", () => {
    render(<ArticleCard article={articleWithOptionals} />);
    expect(screen.getByText("Best: October to March")).toBeInTheDocument();
  });

  it("does NOT show bestSeason badge when not provided", () => {
    render(<ArticleCard article={article} />);
    expect(screen.queryByText(/Best:/)).toBeNull();
  });

  it("shows terrain badge when provided", () => {
    render(<ArticleCard article={articleWithOptionals} />);
    expect(screen.getByText("Wet ghats")).toBeInTheDocument();
  });
});
