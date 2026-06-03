import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Soul Sanchari handles your data: what we store in your browser, the third-party services we use, and how to get in touch.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    heading: "The short version",
    body: [
      "Soul Sanchari is a travel-content website. We do not ask you to create an account, and we do not run advertising or behavioural tracking. We collect as little as possible.",
    ],
  },
  {
    heading: "What we store in your browser",
    body: [
      "When you save an article or guide, that list is kept in your own browser using local storage. It never leaves your device and is not sent to us or anyone else. Clearing your browser data removes it.",
      "We do not currently operate a live newsletter. If we launch one in future, this page will be updated to explain exactly what is collected and how to unsubscribe.",
    ],
  },
  {
    heading: "Third-party services",
    body: [
      "Some pages display photographs served by Unsplash and embedded route maps from Google Maps. When these load, the providers may receive your IP address and set their own cookies, governed by their privacy policies rather than ours.",
      "Our site is hosted on infrastructure that may keep standard server logs (such as IP address and request time) for security and reliability.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can browse Soul Sanchari without giving us any personal information. You can clear locally saved items at any time through your browser settings.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `If you have any questions about this policy, write to us and we will be glad to help.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="A simple, honest privacy policy."
        text="We keep data collection to a minimum. Here is exactly what that means."
      />
      <section className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
        <p className="text-sm text-ink/55">Last updated: 3 June 2026</p>
        <div className="prose-ss mt-6">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <p>
            Email:{" "}
            <Link href={`mailto:${site.email}`}>{site.email}</Link>
          </p>
        </div>
      </section>
    </>
  );
}
