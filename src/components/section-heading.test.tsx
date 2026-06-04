import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { SectionHeading } from "./section-heading";

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("SectionHeading", () => {
  it("renders the title", () => {
    render(<SectionHeading title="Explore India" />);
    expect(screen.getByText("Explore India")).toBeInTheDocument();
  });

  it("renders eyebrow when provided", () => {
    render(<SectionHeading title="Explore India" eyebrow="India Travel" />);
    expect(screen.getByText("India Travel")).toBeInTheDocument();
  });

  it("does not render an eyebrow element when not provided", () => {
    render(<SectionHeading title="Explore India" />);
    expect(screen.queryByText(/India Travel/)).toBeNull();
  });

  it("renders text when provided", () => {
    render(<SectionHeading title="Explore India" text="Roads and routes from across the subcontinent." />);
    expect(screen.getByText("Roads and routes from across the subcontinent.")).toBeInTheDocument();
  });

  it("renders a link with the action label when both href and action are provided", () => {
    render(<SectionHeading title="Explore India" href="/india" action="See all" />);
    const link = screen.getByRole("link", { name: "See all" });
    expect(link).toHaveAttribute("href", "/india");
  });

  it("does not render a link when href is missing", () => {
    render(<SectionHeading title="Explore India" action="See all" />);
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("does not render a link when action is missing", () => {
    render(<SectionHeading title="Explore India" href="/india" />);
    expect(screen.queryByRole("link")).toBeNull();
  });
});
