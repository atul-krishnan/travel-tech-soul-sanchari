import { describe, expect, it } from "vitest";
import { vervTripHandoff } from "../../src/lib/verv-handoff";

describe("VERV trip handoff", () => {
  it("uses the configured VERV enquiry link until the website is verified", () => {
    const handoff = vervTripHandoff(false);
    const url = new URL(handoff.href);
    expect(handoff.channel).toBe("whatsapp");
    expect(url.hostname).toBe("wa.me");
    expect(url.searchParams.get("text")).toMatch(/^Theyyam trip · Kannur or Kasaragod\n\nHi Verv,/);
  });

  it("sends visitors to the private-trip page after the release flag is enabled", () => {
    const handoff = vervTripHandoff(true);
    expect(handoff).toMatchObject({
      channel: "website",
      href: "https://vervtravel.com/plan-a-trip?source=theyyam-calendar",
    });
    expect(vervTripHandoff(true, "theyyam-guide").href).toContain("source=theyyam-guide");
  });
});
