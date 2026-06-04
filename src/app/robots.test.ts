import { describe, it, expect } from "vitest";
import robots from "./robots";
import { site } from "@/lib/content";

describe("robots", () => {
  it("allows all user agents to crawl everything", () => {
    const result = robots();
    expect(result.rules).toMatchObject({
      userAgent: "*",
      allow: "/",
    });
  });

  it("points the sitemap to the correct domain URL", () => {
    const result = robots();
    expect(result.sitemap).toBe(`${site.domain}/sitemap.xml`);
  });

  it("returns a valid robots object on every call", () => {
    const result = robots();
    expect(result).toHaveProperty("rules");
    expect(result).toHaveProperty("sitemap");
  });
});
