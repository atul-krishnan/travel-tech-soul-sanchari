import { describe, expect, it } from "vitest";
import { nightEnquiry, nightLabel, nightShort, tripEnquiry, visitEnquiry, whatsAppLink } from "../../src/lib/theyyam-enquiry";

const festival = { festival: "Kaliyattam", shrine: "Sample Kavu", district: "Kannur", dates: "11–14 Dec 2026" };

describe("Theyyam enquiries", () => {
  it("leaves blanks for anything the visitor has not chosen", () => {
    const text = visitEnquiry(festival);
    expect(text).toMatch(/^Hi VERV team, we’d like to visit the Theyyam at Sample Kavu, Kannur \(11–14 Dec 2026\)\.\n\n/);
    expect(text).toContain("Nights: ___\nGroup size: ___\nStarting from: ___\nI’d like help with: ___");
  });

  it("fills in nights, group size, starting point and help in a fixed order", () => {
    const text = visitEnquiry({ ...festival, nights: ["Sat 12", "Sun 13"], people: 4, startingFrom: " Kochi ", help: ["stay", "trip"] });
    expect(text).toContain("Nights: Sat 12, Sun 13\nGroup size: 4\nStarting from: Kochi\nI’d like help with: stay, a wider Kannur trip");
  });

  it("labels nights and links to the VERV WhatsApp number", () => {
    expect(nightLabel("2026-12-11")).toBe("Fri 11 Dec");
    expect(nightShort("2027-01-03")).toBe("Sun 3");
    const link = new URL(whatsAppLink(tripEnquiry(festival)));
    expect(link.origin + link.pathname).toBe("https://wa.me/917994156854");
    expect(link.searchParams.get("text")).toContain("a custom Kannur trip around Kaliyattam at Sample Kavu");
    expect(nightEnquiry("2026-12-26")).toContain("in Kannur or Kasaragod on Sat 26 Dec");
    expect(nightEnquiry("2026-12-26", "Kasaragod")).toContain("in Kasaragod on Sat 26 Dec");
  });
});
