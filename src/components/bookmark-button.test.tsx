import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { cleanup, render, screen, fireEvent, act } from "@testing-library/react";
import { BookmarkButton } from "./bookmark-button";

const STORAGE_KEY = "soul-sanchari-saved";

const baseItem = {
  id: "article:test-slug",
  title: "Test Article",
  href: "/blog/test-slug",
  type: "article" as const,
};

// Render the component and flush the initial setTimeout(sync, 0) so state
// reflects localStorage before any assertion.
async function renderAndFlush(item = baseItem) {
  render(<BookmarkButton item={item} />);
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

describe("BookmarkButton", () => {
  it("renders with Save label when item is not in localStorage", async () => {
    await renderAndFlush();
    expect(screen.getByText("Save")).toBeInTheDocument();
  });

  it("renders with Saved label when item is already in localStorage", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([baseItem]));
    await renderAndFlush();
    expect(screen.getByText("Saved")).toBeInTheDocument();
  });

  it("saves the item to localStorage on click", async () => {
    await renderAndFlush();
    fireEvent.click(screen.getByRole("button"));
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(baseItem.id);
  });

  it("removes the item from localStorage on second click", async () => {
    await renderAndFlush();
    const button = screen.getByRole("button");
    fireEvent.click(button); // save
    fireEvent.click(button); // unsave
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    expect(stored).toHaveLength(0);
  });

  it("aria-pressed reflects saved state", async () => {
    await renderAndFlush();
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("enforces the 30-item cap — new item is prepended, oldest is dropped", async () => {
    const existing = Array.from({ length: 30 }, (_, i) => ({
      id: `article:item-${i}`,
      title: `Item ${i}`,
      href: `/blog/item-${i}`,
      type: "article" as const,
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

    await renderAndFlush();
    fireEvent.click(screen.getByRole("button"));

    const stored: typeof existing = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    expect(stored).toHaveLength(30);
    expect(stored[0].id).toBe(baseItem.id);
  });

  it("syncs state when soul-sanchari-saved-updated custom event fires", async () => {
    await renderAndFlush();
    expect(screen.getByText("Save")).toBeInTheDocument();

    act(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([baseItem]));
      window.dispatchEvent(new CustomEvent("soul-sanchari-saved-updated"));
    });

    expect(screen.getByText("Saved")).toBeInTheDocument();
  });

  it("syncs state when the storage event fires (cross-tab update)", async () => {
    await renderAndFlush();
    expect(screen.getByText("Save")).toBeInTheDocument();

    act(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([baseItem]));
      window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
    });

    expect(screen.getByText("Saved")).toBeInTheDocument();
  });

  it("dispatches the custom update event when toggling", async () => {
    const spy = vi.spyOn(window, "dispatchEvent");
    await renderAndFlush();
    fireEvent.click(screen.getByRole("button"));
    expect(spy).toHaveBeenCalledWith(
      expect.objectContaining({ type: "soul-sanchari-saved-updated" })
    );
  });
});
