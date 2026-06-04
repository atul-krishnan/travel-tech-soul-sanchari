import { describe, it, expect } from "vitest";
import { contentAnchor } from "./content-index";

describe("contentAnchor", () => {
  it("lowercases all characters", () => {
    expect(contentAnchor("Hello World")).toBe("hello-world");
  });

  it("replaces spaces with hyphens", () => {
    expect(contentAnchor("hello world")).toBe("hello-world");
  });

  it("replaces punctuation with a single hyphen", () => {
    expect(contentAnchor("Hello, World!")).toBe("hello-world");
  });

  it("removes leading hyphens", () => {
    expect(contentAnchor("!leading special")).toBe("leading-special");
  });

  it("removes trailing hyphens", () => {
    expect(contentAnchor("trailing special!")).toBe("trailing-special");
  });

  it("collapses consecutive special characters into one hyphen", () => {
    expect(contentAnchor("hello   world")).toBe("hello-world");
    expect(contentAnchor("hello -- world")).toBe("hello-world");
  });

  it("preserves numbers in the output", () => {
    expect(contentAnchor("Section 2")).toBe("section-2");
    expect(contentAnchor("Top 10 Tips")).toBe("top-10-tips");
  });

  it("handles a question mark at the end", () => {
    expect(contentAnchor("Is Mahabaleshwar safe in monsoon?")).toBe(
      "is-mahabaleshwar-safe-in-monsoon"
    );
  });

  it("handles a colon", () => {
    expect(contentAnchor("Route map: Mahabaleshwar")).toBe("route-map-mahabaleshwar");
  });

  it("handles a single lowercase word unchanged", () => {
    expect(contentAnchor("introduction")).toBe("introduction");
  });

  it("returns an empty string for all-special-character input", () => {
    expect(contentAnchor("!!!")).toBe("");
  });

  it("matches actual section headings used in articles", () => {
    expect(contentAnchor("Why monsoon changes the place")).toBe(
      "why-monsoon-changes-the-place"
    );
    expect(contentAnchor("A simple two-day route")).toBe("a-simple-two-day-route");
    expect(contentAnchor("Acclimatise before you climb")).toBe(
      "acclimatise-before-you-climb"
    );
  });
});
