import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { DestinationCard } from "./destination-card";

vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const destination = {
  slug: "spiti",
  title: "Spiti Valley",
  eyebrow: "High Himalayan cold desert",
  description: "Monasteries above 4,000 m and rewarding mountain roads.",
  image: "/images/spiti.jpg",
  imageAlt: "Snow-capped Himalayan peaks",
  highlights: ["Key Monastery", "High passes", "Acclimatisation"],
};

describe("DestinationCard", () => {
  it("renders title", () => {
    render(<DestinationCard destination={destination} />);
    expect(screen.getByText("Spiti Valley")).toBeInTheDocument();
  });

  it("renders eyebrow", () => {
    render(<DestinationCard destination={destination} />);
    expect(screen.getByText("High Himalayan cold desert")).toBeInTheDocument();
  });

  it("renders description", () => {
    render(<DestinationCard destination={destination} />);
    expect(
      screen.getByText("Monasteries above 4,000 m and rewarding mountain roads.")
    ).toBeInTheDocument();
  });

  it("has a link to /destinations/[slug]", () => {
    render(<DestinationCard destination={destination} />);
    const links = screen.getAllByRole("link");
    const destLinks = links.filter((l) => l.getAttribute("href") === "/destinations/spiti");
    expect(destLinks.length).toBeGreaterThan(0);
  });

  it("renders highlight chips", () => {
    render(<DestinationCard destination={destination} />);
    expect(screen.getByText("Key Monastery")).toBeInTheDocument();
    expect(screen.getByText("High passes")).toBeInTheDocument();
    expect(screen.getByText("Acclimatisation")).toBeInTheDocument();
  });

  it("each chip links to /destinations/[slug]?focus=[highlight]", () => {
    render(<DestinationCard destination={destination} />);
    const keyMonasteryLink = screen.getByRole("link", { name: "Key Monastery" });
    expect(keyMonasteryLink).toHaveAttribute(
      "href",
      "/destinations/spiti?focus=Key%20Monastery"
    );
    const highPassesLink = screen.getByRole("link", { name: "High passes" });
    expect(highPassesLink).toHaveAttribute("href", "/destinations/spiti?focus=High%20passes");
  });
});
