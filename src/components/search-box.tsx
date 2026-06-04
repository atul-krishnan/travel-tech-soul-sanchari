"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type SearchBoxProps = {
  initialQuery?: string;
  autoFocus?: boolean;
  className?: string;
};

export function SearchBox({ initialQuery = "", autoFocus = false, className = "" }: SearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={`relative ${className}`}>
      <label htmlFor="site-search" className="sr-only">
        Search articles, destinations and guides
      </label>
      <input
        id="site-search"
        type="search"
        name="q"
        value={query}
        autoFocus={autoFocus}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search routes, places, guides…"
        className="w-full rounded-full border border-forest/20 bg-ivory px-4 py-2 pr-10 text-sm text-ink placeholder:text-ink/45 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-forest transition hover:text-rust"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-4 w-4">
          <circle cx="11" cy="11" r="7" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" />
        </svg>
      </button>
    </form>
  );
}
