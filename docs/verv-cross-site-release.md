# Soul Sanchari → VERV: release and operating notes

## Why this handoff exists

Soul Sanchari explains Theyyam and attributes the published festival dates. VERV handles
enquiries for private trips. Keep the calendar editorial and independently useful; never imply a
calendar entry is a reservation or a guarantee of ritual access. The guide links to the calendar's
private-trip section rather than reprinting the sales copy. The main calendar links to that
section first so visitors can see trip scope, what affects the quote, and booking steps without
leaving the site. Use itemised quotes for now. Publish a sample range only after VERV approves
rates, the party size and inclusions that price covers, and the period for which it applies.

## Release order and rollback

1. Confirm current main CI and the latest deployment checks for both repositories. Test desktop and
   mobile. This branch also includes the calendar selector repair. Keep it unpublished while the
   calendar rollout is on hold.
2. Release VERV only when its own gate clears. This launch is enquiries only: no reservation,
   checkout, deposit, or live form/booking API. Verify the public custom domain and HTTPS,
   canonical/redirect behavior, the destination below, and the prefilled WhatsApp URL without sending.
3. Only after step 2, set `PUBLIC_VERV_TRIP_HANDOFF=true` for Soul Sanchari production and rebuild.
   Unset it or set it to false and rebuild on a VERV regression. On either setting the primary quote link remains WhatsApp; the secondary VERV website link
   only appears when the flag is enabled.
4. Verify both the calendar's contextual CTA and the route through the field guide. Inspect the URL
   and greeting; don't submit a simulated live enquiry from someone else's number.
5. Check the latest CI, production health, robots, canonicals and sitemap. Request recrawl only for
   public ready pages. DNS setup is not launch approval. Preserve email-related DNS records.

## Grow in this order

- **Private trips first.** Tag inbound sessions by page or channel, not by personal data in URLs.
  Manually log: new, qualified, draft plan, quoted, won/lost. Define qualified as dates or window,
  party size, place/interest and a workable range. Use prior completed trips as internal evidence; leave collaborators unnamed in outreach and avoid public
  photos, co-branding or testimonials without permission.
- **Retreat referral pilot.** Screen two places already operating a scheduled program. Verify dates,
  host, who takes the booking and refund, room capacity, access, cancellation terms, photos and price
  parity. Keep referral-only at first: the property quotes and collects; record a consented
  referral ID, agreed eligible revenue, fee trigger and completed-stay reconciliation. No advertised
  availability or medical claims without support. Don't present an enquiry as a booking.
- **Advisor pilot stays small.** Interview four people who already plan trips; run a paid,
  hypothetical case and check references. Separate guest and advisor entry points. Do not promise
  inbound volume, an earnings split, paid bookings or recruiting rewards. Sign off on compensation,
  lead attribution, consent and reassignment before assigning a real guest. Track ten qualified
  briefs, five quotes and two conversions as targets, not claims. Build a portal only if manual
  routing is the bottleneck.
- **Instagram and website search.** Soul Sanchari owns dates, how to visit respectfully and the
  editorial calendar. VERV owns private-trip planning and partner-led retreat enquiries. Use unique
  titles and page copy; don't duplicate dates or use Event structured data for unverified
  ceremonies. Pin the calendar Reel to Soul Sanchari; on VERV, show what a private itinerary
  solves and how the WhatsApp handoff works. Use separate source links by profile/format.
  Compare watch time, shares/saves, calendar visits, WhatsApp starts and qualified enquiries,
  not raw reach. Test one hook at a time.

## Finding festival locations

The calendar uses Google's supported Maps URLs rather than drawn markers. District links
follow the active filters; the listing link searches for the full shrine name and locality.
A search is not a verified pin. Add a verified place link to a particular record only when
confirmed; do not turn an approximate area into a shrine marker.
