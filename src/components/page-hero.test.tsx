import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { PageHero } from "./page-hero";

vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("PageHero", () => {
  it("renders the eyebrow", () => {
    render(<PageHero eyebrow="India Travel" title="Stories from the Road" text="A collection of routes." />);
    expect(screen.getByText("India Travel")).toBeInTheDocument();
  });

  it("renders the title", () => {
    render(<PageHero eyebrow="India Travel" title="Stories from the Road" text="A collection of routes." />);
    expect(screen.getByText("Stories from the Road")).toBeInTheDocument();
  });

  it("renders the text", () => {
    render(<PageHero eyebrow="India Travel" title="Stories from the Road" text="A collection of routes." />);
    expect(screen.getByText("A collection of routes.")).toBeInTheDocument();
  });

  it("renders an img when image prop is provided", () => {
    render(
      <PageHero
        eyebrow="India Travel"
        title="Stories from the Road"
        text="A collection of routes."
        image="/images/hero.jpg"
        imageAlt="Mountain road"
      />
    );
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/images/hero.jpg");
    expect(img).toHaveAttribute("alt", "Mountain road");
  });

  it("does not render an img when image prop is omitted", () => {
    render(<PageHero eyebrow="India Travel" title="Stories from the Road" text="A collection of routes." />);
    expect(screen.queryByRole("img")).toBeNull();
  });
});
