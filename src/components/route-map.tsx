import type { Article } from "@/lib/content";

export function RouteMap({ route }: { route: NonNullable<Article["route"]> }) {
  return (
    <section id="route-map" className="not-prose mt-10 rounded-lg border border-black/10 bg-white p-4 shadow-sm">
      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="overflow-hidden rounded-lg border border-black/10">
          <iframe
            title={route.title}
            src={route.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full"
          />
        </div>
        <div className="p-2">
          <p className="text-xs font-bold uppercase text-rust">Interactive route map</p>
          <h2 className="mt-2 font-serif text-3xl leading-tight text-ink">{route.title}</h2>
          <div className="mt-5">
            <h3 className="text-sm font-bold text-forest">Key stops</h3>
            <ul className="mt-3 grid gap-2 text-sm leading-6 text-ink/68">
              {route.stops.map((stop) => (
                <li key={stop}>- {stop}</li>
              ))}
            </ul>
          </div>
          <div className="mt-5">
            <h3 className="text-sm font-bold text-forest">Terrain warnings</h3>
            <ul className="mt-3 grid gap-2 text-sm leading-6 text-ink/68">
              {route.warnings.map((warning) => (
                <li key={warning}>- {warning}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

