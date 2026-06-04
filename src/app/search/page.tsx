import type { Metadata } from "next";
import Link from "next/link";
import { SearchBox } from "@/components/search-box";
import { searchContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Soul Sanchari articles, destinations, and travel guides.",
  alternates: { canonical: "/search" },
  // Search result pages should not be indexed by search engines.
  robots: { index: false, follow: true },
};

type Props = {
  searchParams: Promise<{ q?: string }>;
};

const typeLabel: Record<string, string> = {
  article: "Article",
  destination: "Destination",
  category: "Section",
};

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = query ? searchContent(query) : [];

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
      <p className="text-xs font-bold uppercase text-rust">Search</p>
      <h1 className="mt-2 font-serif text-5xl leading-none text-ink">
        Find a road, place or guide
      </h1>
      <div className="mt-8">
        <SearchBox initialQuery={query} autoFocus />
      </div>

      {query ? (
        <div className="mt-10">
          <p className="text-sm text-ink/60">
            {results.length === 0
              ? `No results for “${query}”.`
              : `${results.length} result${results.length === 1 ? "" : "s"} for “${query}”.`}
          </p>

          {results.length === 0 ? (
            <p className="mt-4 text-sm leading-7 text-ink/65">
              Try a place (like “Ladakh” or “Kerala”), a kind of trip (“road trip”,
              “monsoon”, “first international”), or browse the{" "}
              <Link href="/start-here" className="font-bold text-rust">
                Start Here
              </Link>{" "}
              page.
            </p>
          ) : (
            <ul className="mt-6 grid gap-4">
              {results.map((result) => (
                <li key={result.href}>
                  <Link
                    href={result.href}
                    className="block rounded-lg border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <span className="text-xs font-bold uppercase text-rust">
                      {typeLabel[result.type]}
                    </span>
                    <h2 className="mt-2 font-serif text-2xl leading-tight text-ink">
                      {result.title}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-ink/65">
                      {result.description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p className="mt-8 text-sm leading-7 text-ink/65">
          Search across every article, destination hub, and guide. Try “Spiti”,
          “Thailand”, “stepwells”, or “motorcycle monsoon”.
        </p>
      )}
    </section>
  );
}
