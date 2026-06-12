import Link from "next/link";
import { categories, site } from "@/lib/content";
import { Logo } from "./logo";
import { SocialLinks } from "./social-links";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-forest text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-md text-sm leading-7 text-ivory/72">
            {site.description}
          </p>
          <p className="mt-5 text-sm text-ivory/65">
            Partnerships and hellos:{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold text-brass underline-offset-2 hover:underline"
            >
              {site.email}
            </a>
          </p>
          <p className="mt-3 text-sm text-ivory/65">
            WhatsApp:{" "}
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brass underline-offset-2 hover:underline"
            >
              {site.whatsapp.label}
            </a>
          </p>
          <SocialLinks variant="light" className="mt-5" />
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase text-brass">
            Explore
          </h2>
          <div className="mt-4 grid gap-3 text-sm text-ivory/75">
            <Link href="/about">About</Link>
            <Link href="/start-here">Start Here</Link>
            <Link href="/destinations">Destinations</Link>
            <Link href="/videos">Videos</Link>
            <Link href="/resources">Resources</Link>
            <Link href="/saved">Saved</Link>
            <Link href="/collaborate">Collaborate</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase text-brass">
            Sections
          </h2>
          <div className="mt-4 grid gap-3 text-sm text-ivory/75">
            {categories.map((category) => (
              <Link key={category.slug} href={category.href}>
                {category.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-ivory/10 px-5 py-5 text-center text-xs text-ivory/55">
        © {new Date().getFullYear()} Soul Sanchari. Travel deeper into roads, cultures and stories.
      </div>
    </footer>
  );
}
