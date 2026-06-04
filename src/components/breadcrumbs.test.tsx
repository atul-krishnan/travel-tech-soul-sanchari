import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Breadcrumbs } from "./breadcrumbs";

afterEach(cleanup);

const items = [
  { name: "Home", href: "/" },
  { name: "Destinations", href: "/destinations" },
  { name: "Spiti Valley", href: "/destinations/spiti" },
];

describe("Breadcrumbs", () => {
  it("renders a link for every non-final crumb", () => {
    render(<Breadcrumbs items={items} />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Destinations" })).toHaveAttribute(
      "href",
      "/destinations"
    );
  });

  it("renders the final crumb as the current page, not a link", () => {
    render(<Breadcrumbs items={items} />);
    expect(screen.queryByRole("link", { name: "Spiti Valley" })).toBeNull();
    const current = screen.getByText("Spiti Valley");
    expect(current).toHaveAttribute("aria-current", "page");
  });

  it("emits BreadcrumbList structured data with absolute URLs", () => {
    const { container } = render(<Breadcrumbs items={items} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    const data = JSON.parse(script!.innerHTML);
    expect(data["@type"]).toBe("BreadcrumbList");
    expect(data.itemListElement).toHaveLength(3);
    expect(data.itemListElement[0].position).toBe(1);
    expect(data.itemListElement[2].item).toMatch(/\/destinations\/spiti$/);
  });

  it("has an accessible breadcrumb landmark", () => {
    render(<Breadcrumbs items={items} />);
    expect(screen.getByLabelText("Breadcrumb")).toBeInTheDocument();
  });
});
