import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Logo } from "./logo";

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

describe("Logo", () => {
  it("renders Soul Sanchari text", () => {
    render(<Logo />);
    expect(screen.getByText("Soul Sanchari")).toBeInTheDocument();
  });

  it("renders the tagline", () => {
    render(<Logo />);
    expect(screen.getByText("Roads. Cultures. Stories.")).toBeInTheDocument();
  });

  it("the link points to /", () => {
    render(<Logo />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/");
  });

  it("renders with inverted prop without errors", () => {
    render(<Logo inverted />);
    expect(screen.getByText("Soul Sanchari")).toBeInTheDocument();
  });

  it("renders without inverted prop (default)", () => {
    render(<Logo />);
    expect(screen.getByText("Soul Sanchari")).toBeInTheDocument();
  });
});
