import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { NavMenu } from "./nav-menu";

vi.mock("next/link", () => ({
  default: ({ children, ...props }: { children: React.ReactNode } & Record<string, unknown>) => (
    <a {...props}>{children}</a>
  ),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const items = [
  { href: "/india", label: "India Travel", description: "Indian places and routes." },
  { href: "/international", label: "International Travel" },
];

describe("NavMenu", () => {
  it("renders the trigger label", () => {
    render(<NavMenu label="Stories" items={items} />);
    expect(screen.getByRole("button", { name: /Stories/ })).toBeInTheDocument();
  });

  it("keeps the menu closed by default", () => {
    render(<NavMenu label="Stories" items={items} />);
    expect(screen.queryByRole("menu")).toBeNull();
    expect(screen.getByRole("button", { name: /Stories/ })).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });

  it("opens the menu and shows every item on click", () => {
    render(<NavMenu label="Stories" items={items} />);
    fireEvent.click(screen.getByRole("button", { name: /Stories/ }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /India Travel/ })).toHaveAttribute(
      "href",
      "/india"
    );
    expect(screen.getByRole("menuitem", { name: /International Travel/ })).toHaveAttribute(
      "href",
      "/international"
    );
  });

  it("renders item descriptions when provided", () => {
    render(<NavMenu label="Stories" items={items} />);
    fireEvent.click(screen.getByRole("button", { name: /Stories/ }));
    expect(screen.getByText("Indian places and routes.")).toBeInTheDocument();
  });

  it("closes the menu when an item is selected", () => {
    render(<NavMenu label="Stories" items={items} />);
    fireEvent.click(screen.getByRole("button", { name: /Stories/ }));
    fireEvent.click(screen.getByRole("menuitem", { name: /India Travel/ }));
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("closes the menu on Escape", () => {
    render(<NavMenu label="Stories" items={items} />);
    fireEvent.click(screen.getByRole("button", { name: /Stories/ }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("toggles aria-expanded as it opens and closes", () => {
    render(<NavMenu label="Stories" items={items} />);
    const trigger = screen.getByRole("button", { name: /Stories/ });
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
