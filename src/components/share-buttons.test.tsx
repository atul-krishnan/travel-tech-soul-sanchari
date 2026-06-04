import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { cleanup, render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ShareButtons } from "./share-buttons";

afterEach(cleanup);

describe("ShareButtons", () => {
  it("renders WhatsApp, X, Facebook, and copy controls", () => {
    render(<ShareButtons path="/blog/test" title="Test Article" />);
    expect(screen.getByRole("link", { name: "WhatsApp" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "X" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Facebook" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy link" })).toBeInTheDocument();
  });

  it("builds share links that include the absolute page URL", async () => {
    render(<ShareButtons path="/blog/test-slug" title="Hello" />);
    await waitFor(() => {
      const whatsapp = screen.getByRole("link", { name: "WhatsApp" });
      expect(whatsapp.getAttribute("href")).toContain(
        encodeURIComponent("/blog/test-slug")
      );
    });
  });

  describe("copy to clipboard", () => {
    beforeEach(() => {
      Object.assign(navigator, {
        clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
      });
    });

    it("writes the URL to the clipboard and confirms", async () => {
      render(<ShareButtons path="/blog/test-slug" title="Hello" />);
      fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        expect.stringContaining("/blog/test-slug")
      );
      expect(await screen.findByText("Link copied")).toBeInTheDocument();
    });
  });
});
