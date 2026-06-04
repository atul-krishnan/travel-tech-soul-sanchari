import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { cleanup, render, screen, act } from "@testing-library/react";
import { SavedLibrary } from "./saved-library";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
  }: {
    href: string;
    children: React.ReactNode;
  }) => <a href={href}>{children}</a>,
}));

const STORAGE_KEY = "soul-sanchari-saved";

type SavedItem = {
  id: string;
  title: string;
  href: string;
  type: "article" | "resource";
};

const makeItems = (n: number): SavedItem[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `article:item-${i}`,
    title: `Article ${i}`,
    href: `/blog/item-${i}`,
    type: "article" as const,
  }));

// Render and flush the initial setTimeout(sync, 0) so items from localStorage
// are loaded into state before assertions run.
async function renderAndFlush() {
  render(<SavedLibrary />);
  await act(async () => {
    vi.runAllTimers();
  });
}

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("SavedLibrary", () => {
  it("shows the empty-state message when nothing is saved", async () => {
    await renderAndFlush();
    expect(
      screen.getByText(/Save articles and guides as you plan/i)
    ).toBeInTheDocument();
  });

  it("shows saved items once localStorage is populated on mount", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(makeItems(2)));
    await renderAndFlush();
    expect(screen.getByText("Article 0")).toBeInTheDocument();
    expect(screen.getByText("Article 1")).toBeInTheDocument();
  });

  it("renders a correctly-linked anchor for each saved item", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(makeItems(1)));
    await renderAndFlush();
    const link = screen.getByRole("link", { name: "Article 0" });
    expect(link).toHaveAttribute("href", "/blog/item-0");
  });

  it("updates when soul-sanchari-saved-updated event fires", async () => {
    await renderAndFlush();
    expect(
      screen.getByText(/Save articles and guides as you plan/i)
    ).toBeInTheDocument();

    act(() => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([
          { id: "article:new", title: "New Article", href: "/blog/new", type: "article" },
        ])
      );
      window.dispatchEvent(new CustomEvent("soul-sanchari-saved-updated"));
    });

    expect(screen.getByText("New Article")).toBeInTheDocument();
  });

  it("updates when the storage event fires (cross-tab sync)", async () => {
    await renderAndFlush();

    act(() => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([
          {
            id: "article:cross-tab",
            title: "Cross-Tab Article",
            href: "/blog/cross-tab",
            type: "article",
          },
        ])
      );
      window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
    });

    expect(screen.getByText("Cross-Tab Article")).toBeInTheDocument();
  });

  it("returns to empty state when all items are removed externally", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(makeItems(1)));
    await renderAndFlush();
    expect(screen.getByText("Article 0")).toBeInTheDocument();

    act(() => {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new CustomEvent("soul-sanchari-saved-updated"));
    });

    expect(
      screen.getByText(/Save articles and guides as you plan/i)
    ).toBeInTheDocument();
  });
});
