import type { Metadata } from "next";
import Link from "next/link";
import { SavedLibrary } from "@/components/saved-library";

export const metadata: Metadata = {
  title: "Saved",
  description:
    "Your saved Soul Sanchari articles and guides, kept privately in this browser.",
  alternates: { canonical: "/saved" },
  robots: { index: false, follow: true },
};

export default function SavedPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
      <p className="text-xs font-bold uppercase text-rust">Your shelf</p>
      <h1 className="mt-2 font-serif text-5xl leading-none text-ink">
        Saved for later
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-8 text-ink/75">
        Anything you save with the “Save” button on an article or guide appears
        here. It is stored privately in this browser only — no account needed, so
        it stays on this device.
      </p>
      <div className="mt-8">
        <SavedLibrary />
      </div>
      <p className="mt-8 text-sm text-ink/75">
        Looking for something to add?{" "}
        <Link href="/start-here" className="font-bold text-rust">
          Start exploring
        </Link>
        .
      </p>
    </section>
  );
}
