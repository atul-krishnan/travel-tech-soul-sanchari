"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

// A nav link that knows when its route (or a child route) is active, so the
// header can show readers where they are. Sets aria-current for assistive
// tech and highlights the label for everyone else.
export function NavLink({ href, className = "", children }: NavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`transition hover:text-rust ${active ? "font-bold text-rust" : ""} ${className}`}
    >
      {children}
    </Link>
  );
}
