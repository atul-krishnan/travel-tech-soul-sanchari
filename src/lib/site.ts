// Site-wide settings. Keep everything here pan-India: Kerala and Theyyam
// wording belongs only on Kerala and Theyyam pages.
export const site = {
  name: "Soul Sanchari",
  tagline: "Journeys that stay with you",
  description:
    "Stories on India's roads, cultures and seasons, and the places beyond, for people who love stories.",
  publisher: "Nirveya Ventures LLP",
  /** Public contact address; also where form messages go by default. */
  email: "contact@soulsanchari.com",
  editor: "Atul Krishnan",
  /** Byline for unsigned staff pieces. JSON-LD credits these to the Organization, not a person. */
  desk: "Soul Sanchari desk",
  locale: "en_IN",
  defaultOgImage: "/images/og-default.jpg",
} as const;

/**
 * The editor's own public profiles, emitted as `sameAs` on his Person entity.
 * Leave empty until real URLs are confirmed: a wrong profile is worse than none.
 * TODO(atul): add your Instagram, YouTube and LinkedIn profile URLs.
 */
export const editorProfiles: string[] = [];

/** Longest <title> before search results truncate it. Checked after every build by scripts/check-seo.mjs. */
export const TITLE_MAX = 60;

export const socials = [
  { label: "Instagram", href: "https://instagram.com/soul.sanchari" },
  { label: "YouTube", href: "https://youtube.com/@thetravelcodebyatul" },
  { label: "WhatsApp", href: "https://wa.me/917994156854" },
] as const;

export const primaryNav = [
  { label: "Stories", href: "/stories", match: ["/stories", "/blog"] },
  { label: "Inner Journeys", href: "/inner-journeys", match: ["/inner-journeys"] },
  { label: "Destinations", href: "/destinations", match: ["/destinations"] },
  { label: "Resources", href: "/resources", match: ["/resources"] },
] as const;

export const footerNav = [
  {
    heading: "Read",
    links: [
      { label: "Stories", href: "/stories" },
      { label: "Inner Journeys", href: "/inner-journeys" },
      { label: "Destinations", href: "/destinations" },
      { label: "Resources", href: "/resources" },
      { label: "Videos", href: "/stories?section=videos" },
    ],
  },
  {
    heading: "Sections",
    links: [
      { label: "India", href: "/stories?section=india" },
      { label: "International", href: "/stories?section=international" },
      { label: "Culture", href: "/stories?section=culture" },
      { label: "Road trips", href: "/stories?section=road-trips" },
      { label: "Data stories", href: "/stories?section=data-stories" },
      { label: "Inner Journeys", href: "/stories?section=inner-journeys" },
    ],
  },
  {
    heading: "Soul Sanchari",
    links: [
      { label: "About", href: "/about" },
      { label: "Editorial standards", href: "/about#standards" },
      { label: "Corrections", href: "/about#corrections" },
      { label: "Collaborate", href: "/collaborate" },
      { label: "Contact", href: "/about#contact" },
    ],
  },
] as const;
