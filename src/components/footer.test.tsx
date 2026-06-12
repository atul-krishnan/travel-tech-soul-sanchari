import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Footer } from "./footer";
import { categories } from "@/lib/content";

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock("./social-links", () => ({
  SocialLinks: () => <div data-testid="social-links" />,
}));

vi.mock("./logo", () => ({
  Logo: () => <div data-testid="logo" />,
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Footer", () => {
  it("renders the site email link", () => {
    render(<Footer />);
    const emailLink = screen.getByRole("link", { name: "soulsanchari@gmail.com" });
    expect(emailLink).toHaveAttribute("href", "mailto:soulsanchari@gmail.com");
  });

  it("renders the business WhatsApp link", () => {
    render(<Footer />);
    const whatsappLink = screen.getByRole("link", { name: "+91 79941 56854" });
    expect(whatsappLink).toHaveAttribute(
      "href",
      "https://wa.me/917994156854?text=Hi%20Soul%20Sanchari%2C%20I%27d%20like%20to%20connect."
    );
    expect(whatsappLink).toHaveAttribute("target", "_blank");
  });

  it("has a link to /about", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
  });

  it("has a link to /destinations", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Destinations" })).toHaveAttribute(
      "href",
      "/destinations"
    );
  });

  it("has a link to /collaborate", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Collaborate" })).toHaveAttribute(
      "href",
      "/collaborate"
    );
  });

  it("has a link to /saved", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Saved" })).toHaveAttribute("href", "/saved");
  });

  it("has a link to /privacy", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
  });

  it("renders all category titles", () => {
    render(<Footer />);
    for (const category of categories) {
      const links = screen.getAllByRole("link", { name: category.title });
      expect(links.length).toBeGreaterThan(0);
    }
  });

  it("has the copyright notice containing Soul Sanchari", () => {
    render(<Footer />);
    expect(screen.getByText(/Soul Sanchari/)).toBeInTheDocument();
  });
});
