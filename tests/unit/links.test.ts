import { describe, expect, it } from "vitest";
import { cleanCode, openDates, tripMessage, trips, tripWhatsApp, visitRef } from "../../src/lib/links";

const theyyam = trips.find((t) => t.id === "theyyam")!;

describe("/links page", () => {
  it("labels an enquiry with the reel code and the account", () => {
    expect(visitRef(new URLSearchParams("r=fire-v3&utm_campaign=soul_sanchari"))).toBe("fire-v3 / soul.sanchari");
    expect(visitRef(new URLSearchParams("utm_content=cake-v2&utm_campaign=vervtravel"))).toBe("cake-v2 / vervtravel");
    expect(visitRef(new URLSearchParams(""))).toBe("bio");
  });

  it("keeps only safe characters from the URL", () => {
    expect(cleanCode("<script>Fire V3")).toBe("scriptfirev3");
    expect(cleanCode("")).toBeUndefined();
  });

  it("starts each WhatsApp message with the trip keyword and ends with the ref", () => {
    const text = tripMessage(theyyam, "fire / soul.sanchari");
    expect(text.startsWith("THEYYAM · The Theyyam weekends in Kannur\n\nHi Verv,")).toBe(true);
    expect(text.endsWith("(ref: fire / soul.sanchari)")).toBe(true);
    expect(new URL(tripWhatsApp(theyyam)).hostname).toBe("wa.me");
  });

  it("hides dates once their last day to ask has passed", () => {
    expect(openDates(theyyam, "2026-12-13")).toHaveLength(3);
    expect(openDates(theyyam, "2027-01-01").map((d) => d.label)).toEqual(["5 – 7 Feb", "12 – 15 Feb"]);
  });

  it("keeps the closed forest weekend on the page without dates to ask about", () => {
    const forest = trips.find((t) => t.id === "forest")!;
    expect(forest.closed).toBe(true);
    expect(openDates(forest, "2027-01-01")).toEqual([]);
  });

  it("prices only the Theyyam night, and never names a guide", () => {
    expect(JSON.stringify(trips.filter((t) => t.id !== "night"))).not.toMatch(/₹/);
    expect(JSON.stringify(trips)).not.toMatch(/Prakash|Jitin|Jithin/);
  });

  it("leads with the private Theyyam night at the matched prices", () => {
    expect(trips[0].id).toBe("night");
    expect(trips[0].facts.slice(0, 3)).toEqual(["₹7,999 for 1–2 guests", "₹8,999 for 3–4", "₹10,499 for 5–6"]);
    expect(tripMessage(trips[0])).toBe("NIGHT · A private Theyyam night in Kannur\n\nHi Verv, I'd like to ask about this.\n\nDate: \nNumber of people: \nStaying at: \n\n(ref: bio)");
  });
});
