import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Header } from "./header";

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock("./logo", () => ({
  Logo: () => <div data-testid="logo" />,
}));

vi.mock("./search-box", () => ({
  SearchBox: () => <div data-testid="search-box" />,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/",
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Header", () => {
  it("renders the logo", () => {
    render(<Header />);
    expect(screen.getAllByTestId("logo").length).toBeGreaterThan(0);
  });

  it("renders the search box", () => {
    render(<Header />);
    expect(screen.getAllByTestId("search-box").length).toBeGreaterThan(0);
  });

  it("has a link to /destinations", () => {
    render(<Header />);
    const links = screen.getAllByRole("link", { name: "Destinations" });
    expect(links.some((l) => l.getAttribute("href") === "/destinations")).toBe(true);
  });

  it("has a Start Here link", () => {
    render(<Header />);
    const links = screen.getAllByRole("link", { name: "Start Here" });
    expect(links.some((l) => l.getAttribute("href") === "/start-here")).toBe(true);
  });

  it("has an Airplane Mode link to /airplane-mode", () => {
    render(<Header />);
    const links = screen.getAllByRole("link", { name: "Airplane Mode" });
    expect(links.some((l) => l.getAttribute("href") === "/airplane-mode")).toBe(true);
  });

  it("has a Saved link", () => {
    render(<Header />);
    const links = screen.getAllByRole("link", { name: "Saved" });
    expect(links.length).toBeGreaterThan(0);
  });

  it("has a Collaborate link", () => {
    render(<Header />);
    const links = screen.getAllByRole("link", { name: "Collaborate" });
    expect(links.some((l) => l.getAttribute("href") === "/collaborate")).toBe(true);
  });

  it("groups categories under a Stories dropdown", () => {
    render(<Header />);
    expect(screen.getByRole("button", { name: /Stories/ })).toBeInTheDocument();
  });

  it("has a Resources link", () => {
    render(<Header />);
    const links = screen.getAllByRole("link", { name: "Resources" });
    expect(links.some((l) => l.getAttribute("href") === "/resources")).toBe(true);
  });
});
