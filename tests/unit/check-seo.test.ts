import { describe, expect, it } from "vitest";
import { checkPage } from "../../scripts/check-seo.mjs";

const page = (title: string, description: string, extra = "") =>
  `<head><title>${title}</title><meta name="description" content="${description}">${extra}</head>`;
const okDescription = "A description long enough to make a useful search snippet for the page in question.";

describe("SEO snippet check", () => {
  it("passes a title within 60 and a description within 70–160", () => {
    expect(checkPage(page("Goa Travel Guide: Beyond the Beaches | Soul Sanchari", okDescription))).toEqual([]);
  });

  it("counts decoded characters, not entities", () => {
    expect(checkPage(page("Kashmir Travel Guide: Best Time &amp; Routes | Soul Sanchari", okDescription))).toEqual([]);
  });

  it("flags long titles and out-of-range descriptions", () => {
    const problems = checkPage(page("x".repeat(61), "Too short."));
    expect(problems).toHaveLength(2);
    expect(problems[0]).toMatch(/title is 61 chars/);
    expect(problems[1]).toMatch(/description is 10 chars/);
  });

  it("skips noindex pages", () => {
    expect(checkPage(page("x".repeat(80), "", '<meta name="robots" content="noindex, follow">'))).toEqual([]);
  });
});
