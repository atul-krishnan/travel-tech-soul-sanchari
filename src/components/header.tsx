import Link from "next/link";
import { categories } from "@/lib/content";
import { Logo } from "./logo";
import { SearchBox } from "./search-box";

const primaryNav = [
  { href: "/start-here", label: "Start Here" },
  { href: "/destinations", label: "Destinations" },
  ...categories.slice(0, 4).map((category) => ({
    href: category.href,
    label: category.navTitle,
  })),
  { href: "/resources", label: "Resources" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-ivory/92 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-5 text-sm font-medium text-ink/75 lg:flex">
          {primaryNav.map((item) => (
            <Link key={item.href} className="transition hover:text-rust" href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <SearchBox className="w-52" />
          <Link
            href="/saved"
            className="inline-flex items-center gap-1 text-sm font-semibold text-forest transition hover:text-rust"
          >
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
        {primaryNav.map((item) => (
          <Link key={item.href} className="shrink-0" href={item.href}>
            {item.label}
          </Link>
        ))}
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
