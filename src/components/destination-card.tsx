import Image from "next/image";
import Link from "next/link";

type DestinationCardProps = {
  destination: {
    slug: string;
    title: string;
    eyebrow: string;
    description: string;
    image: string;
    imageAlt: string;
    highlights: string[];
  };
};

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/destinations/${destination.slug}`} className="block">
        <div className="relative aspect-[4/3]">
          <Image
            src={destination.image}
            alt={destination.imageAlt}
            fill
            sizes="(min-width: 1024px) 25vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="p-5">
        <p className="text-xs font-bold uppercase text-rust">
          {destination.eyebrow}
        </p>
        <Link href={`/destinations/${destination.slug}`}>
          <h3 className="mt-2 font-serif text-2xl text-ink">{destination.title}</h3>
        </Link>
        <p className="mt-3 text-sm leading-7 text-ink/75">{destination.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {destination.highlights.map((highlight) => (
            <Link
              key={highlight}
              href={`/destinations/${destination.slug}?focus=${encodeURIComponent(highlight)}`}
              className="rounded-full bg-brass/25 px-3 py-1 text-xs font-semibold text-forest transition hover:bg-brass/45"
            >
              {highlight}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
