import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
};

export function PageHero({ eyebrow, title, text, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      {image ? (
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          priority
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          className="object-cover opacity-35"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/80 to-forest/20" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:py-28 lg:px-8">
        <p className="text-xs font-bold uppercase text-brass">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-[0.95] md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/78">{text}</p>
      </div>
    </section>
  );
}
