import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-forest text-ivory">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-5 py-24 lg:px-8">
        <p className="text-xs font-bold uppercase text-brass">Lost the trail</p>
        <h1 className="mt-4 font-serif text-6xl leading-[0.95] md:text-7xl">
          This road does not exist.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-ivory/78">
          The page you were looking for may have moved or never been here. Let us
          get you back to a road worth travelling.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-brass px-6 py-3 text-sm font-bold text-ink transition hover:bg-ivory"
          >
            Back to home
          </Link>
          <Link
            href="/start-here"
            className="rounded-full border border-ivory/45 px-6 py-3 text-sm font-bold text-ivory transition hover:bg-ivory hover:text-forest"
          >
            Start here
          </Link>
        </div>
      </div>
    </section>
  );
}
