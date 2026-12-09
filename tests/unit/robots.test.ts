import { describe, expect, it } from "vitest";

describe("robots.txt", async () => {
  const { robotsTxt, aiSearchBots } = await import("../../src/lib/robots");
  const text = robotsTxt("https://www.soulsanchari.com/sitemap-index.xml");
  const groups = text.split("\n\n").filter((g) => g.includes("User-agent"));

  it("names each AI search bot and gives it the same rules as everyone else", () => {
    for (const bot of aiSearchBots) expect(text).toContain("User-agent: " + bot);
    for (const group of groups) {
      expect(group).toContain("Allow: /");
      expect(group).toContain("Disallow: /api/");
    }
  });

  it("does not single out training crawlers yet", () => {
    for (const bot of ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"]) expect(text).not.toContain(bot);
    expect(text).toMatch(/Sitemap: https:\/\/www\.soulsanchari\.com\/sitemap-index\.xml/);
  });
});
