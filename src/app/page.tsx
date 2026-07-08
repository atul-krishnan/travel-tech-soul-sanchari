import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { BookmarkButton } from "@/components/bookmark-button";
import { DestinationCard } from "@/components/destination-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { SectionHeading } from "@/components/section-heading";
import { articles, categories, destinations, founderProfile, getCategory, resourceGuides, site } from "@/lib/content";

const featuredArticles = articles.filter((article) => article.featured);
const latestArticles = articles.filter((article) => !article.featured).slice(-3);

export default function Home() {
  return (
    <>
      <section className="relative min-h-[82vh] overflow-hidden bg-forest text-ivory">
        <Image
          src="/images/sahyadri-monsoon-road.jpg"
          alt="A wet Sahyadri ghat road curving through monsoon hills"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/75 to-transparent" />
        <div className="relative mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-center px-5 py-20 lg:px-8">
          <p className="text-xs font-bold uppercase text-brass">
            {site.name} · Indian travel, culture and roads
          </p>
          {/* The H1 carries the value proposition, not the brand name — the
              logo in the header already says who we are. */}
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-none md:text-7xl">
            Travel deeper into India&apos;s roads, cultures and stories.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-ivory/84">
            A cinematic travel brand for monsoon journeys, Indian cultural
            history, road trips, motorcycle routes, and first international
            adventures from India.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/start-here"
              className="rounded-full bg-brass px-6 py-3 text-sm font-bold text-ink transition hover:bg-ivory"
            >
              Start exploring
            </Link>
            <Link
              href="/destinations"
              className="rounded-full border border-ivory/45 px-6 py-3 text-sm font-bold text-ivory transition hover:bg-ivory hover:text-forest"
            >
              Browse destinations
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-5 py-14 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Cinematic", "Warm visuals, slower pacing, and narrative-led travel pages."],
            ["Cultural", "History, place memory, etiquette, and context before checklists."],
            ["Practical", "Routes, seasons, budgets, safety notes, and maintainable guides."],
          ].map(([title, text]) => (
            <div key={title} className="border-l border-rust/40 pl-5">
              <h2 className="font-serif text-3xl text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-ink/75">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <SectionHeading
          eyebrow="Featured stories"
          title="Start with monsoon roads, forts and first journeys abroad."
          text="A handful of stories to begin with — Indian seasons, cultural history, road-trip routes, and first international trips planned from India."
          href="/start-here"
          action="See where to start"
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Lead feature: the image fills the full column height with the
              headline overlaid, so it stays level with the two supporting
              cards instead of leaving empty space beneath a short card. */}
          <article className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-lg border border-black/10 shadow-sm lg:min-h-0">
            <Image
              src={featuredArticles[0].image}
              alt={featuredArticles[0].imageAlt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/45 to-ink/5" />
            <div className="absolute right-3 top-3 z-10">
              <BookmarkButton
                item={{
                  id: `article:${featuredArticles[0].slug}`,
                  title: featuredArticles[0].title,
                  href: `/blog/${featuredArticles[0].slug}`,
                  type: "article",
                }}
              />
            </div>
            <div className="relative p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-brass">
                <span>{getCategory(featuredArticles[0].category)?.title}</span>
                <span className="text-ivory/40">/</span>
                <span>{featuredArticles[0].readingTime}</span>
              </div>
              <h3 className="mt-3 max-w-xl font-serif text-3xl leading-tight text-ivory md:text-4xl">
                <Link
                  href={`/blog/${featuredArticles[0].slug}`}
                  className="after:absolute after:inset-0"
                >
                  {featuredArticles[0].title}
                </Link>
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-ivory/82">
                {featuredArticles[0].dek}
              </p>
              <span className="mt-4 inline-flex text-sm font-semibold text-ivory">
                Read the story →
              </span>
            </div>
          </article>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {featuredArticles.slice(1).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Airplane Mode teaser — a slim band that hands off to the dedicated
          digital-detox retreat page rather than telling the whole story here. */}
      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <Link
          href="/airplane-mode"
          className="group relative flex flex-col gap-6 overflow-hidden rounded-lg bg-ink p-7 text-ivory shadow-sm transition hover:shadow-lg md:flex-row md:items-center md:gap-8 md:p-9"
        >
          <Image
            src="/images/manali-trekking.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-25 transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/55" />
          <div className="relative md:flex-1">
            <p className="text-xs font-bold uppercase text-brass">
              New · Digital detox retreats
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
              Put your life in Airplane Mode.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-ivory/78">
              Short Soul Sanchari Unplugged retreats — your phone for 20 minutes a
              day, the rest for nature, movement and real conversation.
            </p>
          </div>
          <span className="relative inline-flex shrink-0 items-center justify-center rounded-full bg-brass px-6 py-3 text-sm font-bold text-ink transition group-hover:bg-ivory">
            Explore Airplane Mode →
          </span>
        </Link>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="rounded-lg border border-black/10 bg-white p-7 shadow-sm">
          <p className="text-xs font-bold uppercase text-rust">Founder profile</p>
          <h2 className="mt-3 font-serif text-4xl leading-none text-ink">
            {founderProfile.name}
          </h2>
          <p className="mt-2 text-sm font-bold text-forest">{founderProfile.role}</p>
          <p className="mt-5 text-sm leading-7 text-ink/75">{founderProfile.philosophy}</p>
          <Link
            href="/about"
            className="mt-5 inline-flex text-sm font-bold text-rust"
          >
            Read the travel philosophy
          </Link>
        </div>
        <NewsletterForm source="homepage" />
      </section>

      <section className="bg-mist/70 px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Destinations"
            title="Destinations explored for depth, not just pins on a map."
            text="Each destination gathers our stories, guides, route notes, and cultural context in one place — so you can plan the whole trip, not just the highlights."
            href="/destinations"
            action="View all destinations"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination) => (
              <DestinationCard key={destination.slug} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase text-rust">
            Explore by section
          </p>
          <h2 className="mt-3 font-serif text-5xl leading-none text-ink">
            Find stories by the kind of journey you are planning.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={category.href}
              className="rounded-lg border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-serif text-2xl text-ink">{category.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ink/75">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-forest px-5 py-16 text-ivory lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase text-brass">
              More from the road
            </p>
            <h2 className="mt-3 font-serif text-5xl leading-none">
              Notes, routes and stories worth a slower read.
            </h2>
            <p className="mt-5 text-base leading-8 text-ivory/70">
              Beyond the featured pieces, these are the working notes and route
              stories we keep adding to after every trip — practical, honest, and
              meant to be useful when you plan your own.
            </p>
          </div>
          <div className="grid gap-5">
            {latestArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="rounded-lg border border-ivory/12 bg-ivory/7 p-5 transition hover:bg-ivory/12"
              >
                <p className="text-xs font-bold uppercase text-brass">
                  {article.region}
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight">{article.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ivory/68">{article.dek}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Real, usable tools beat a "coming soon" roadmap on the homepage —
          these link straight into the resource guides that double as the
          site's lead magnets. */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <SectionHeading
          eyebrow="Free travel resources"
          title="Checklists and planning tools we actually use."
          text="Field-tested companions to the stories — packing lists, document checklists, budget sheets, and etiquette notes, free to use before any trip."
          href="/resources"
          action="Browse all resources"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {resourceGuides
            .filter((resource) => resource.status === "ready")
            .slice(0, 3)
            .map((resource) => (
              <Link
                key={resource.slug}
                href={`/resources/${resource.slug}`}
                className="group rounded-lg border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-xs font-bold uppercase text-rust">{resource.category}</p>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-ink">
                  {resource.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-ink/75">{resource.deck}</p>
                <span className="mt-4 inline-flex text-sm font-semibold text-rust">
                  Open the guide →
                </span>
              </Link>
            ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="rounded-lg border border-black/10 bg-white p-8 shadow-sm md:p-12">
          <p className="text-xs font-bold uppercase text-rust">
            Work with Soul Sanchari
          </p>
          <h2 className="mt-3 max-w-4xl font-serif text-4xl leading-tight text-ink md:text-6xl">
            Premium travel stories for tourism boards, stays, brands and cultural journeys.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-ink/75">
            We partner on sponsored travel stories, hotel and homestay features,
            destination campaigns, field-tested gear reviews, and YouTube and blog
            packages — always with cultural respect and practical value.
          </p>
          <Link
            href="/collaborate"
            className="mt-7 inline-flex rounded-full bg-forest px-6 py-3 text-sm font-bold text-ivory transition hover:bg-rust"
          >
            See collaboration options
          </Link>
        </div>
      </section>
    </>
  );
}
