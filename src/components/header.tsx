import Link from "next/link";
import { categories } from "@/lib/content";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { SearchBox } from "./search-box";

// Top-level destinations stay as direct links; the six content categories are
// grouped under a single "Stories" dropdown so the bar stays uncluttered.
const mainNav = [
  { href: "/start-here", label: "Start Here" },
  { href: "/destinations", label: "Destinations" },
  { href: "/airplane-mode", label: "Airplane Mode" },
];

const storiesItems = categories.map((category) => ({
  href: category.href,
  label: category.title,
  description: category.description,
}));

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-ivory/92 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink/75 lg:flex">
          {mainNav.map((item) => (
            <Link key={item.href} className="transition hover:text-rust" href={item.href}>
              {item.label}
            </Link>
          ))}
          <NavMenu label="Stories" items={storiesItems} />
          <Link className="transition hover:text-rust" href="/resources">
            Resources
          </Link>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <SearchBox className="w-48" />
          <Link
            href="/saved"
            aria-label="Saved stories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition hover:text-rust"
          >
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M5 3.75A2.75 2.75 0 0 1 7.75 1h4.5A2.75 2.75 0 0 1 15 3.75V18a.75.75 0 0 1-1.2.6L10 15.69 6.2 18.6A.75.75 0 0 1 5 18V3.75Z" />
            </svg>
            Saved
          </Link>
          <Link
            href="/collaborate"
            className="rounded-full border border-forest/25 px-4 py-2 text-sm font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-ivory"
          >
            Collaborate
          </Link>
        </div>
      </div>
      <div className="px-5 pb-3 lg:hidden">
        <SearchBox />
      </div>
      <nav className="no-scrollbar flex gap-4 overflow-x-auto border-t border-black/5 px-5 py-3 text-sm font-medium text-ink/70 lg:hidden">
        {mainNav.map((item) => (
          <Link key={item.href} className="shrink-0" href={item.href}>
            {item.label}
          </Link>
        ))}
        {categories.map((category) => (
          <Link key={category.slug} className="shrink-0" href={category.href}>
            {category.navTitle}
          </Link>
        ))}
        <Link className="shrink-0" href="/resources">
          Resources
        </Link>
        <Link className="shrink-0" href="/saved">
          Saved
        </Link>
        <Link className="shrink-0 text-rust" href="/collaborate">
          Collaborate
        </Link>
      </nav>
    </header>
  );
}
