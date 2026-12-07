import { planningWhatsApp } from "./theyyam";

type EntryPoint = "theyyam-calendar" | "theyyam-guide";

/**
 * Only point readers to VERV once its custom domain and public itinerary page
 * pass the release smoke test. The existing WhatsApp enquiry stays usable
 * while VERV is in private preview or during a rollback.
 */
export function vervTripHandoff(webReady: boolean, entry: EntryPoint = "theyyam-calendar") {
  if (!webReady) return { href: planningWhatsApp(), label: "Ask VERV on WhatsApp", channel: "whatsapp" as const };

  const destination = new URL("https://vervtravel.com/plan-a-trip");
  destination.searchParams.set("source", entry);
  return { href: destination.href, label: "Plan a private trip with VERV", channel: "website" as const };
}
