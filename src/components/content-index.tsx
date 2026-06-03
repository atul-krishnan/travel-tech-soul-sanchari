export function contentAnchor(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ContentIndex({ headings }: { headings: string[] }) {
  return (
    <nav className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
      <p className="text-xs font-bold uppercase text-rust">Guide index</p>
      <div className="mt-4 grid gap-3 text-sm font-semibold text-forest">
        {headings.map((heading) => (
          <a key={heading} href={`#${contentAnchor(heading)}`} className="hover:text-rust">
            {heading}
          </a>
        ))}
        <a href="#newsletter" className="hover:text-rust">
          Get the checklist
        </a>
      </div>
    </nav>
  );
}

