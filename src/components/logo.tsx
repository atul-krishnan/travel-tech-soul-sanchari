import Image from "next/image";
import Link from "next/link";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="SoulSanchari home"
      className="group inline-flex shrink-0 items-center gap-3"
    >
      <Image
        src="/soul-sanchari-mark.png"
        alt=""
        width={64}
        height={64}
        className="h-12 w-12 rounded-full shadow-sm md:h-14 md:w-14"
      />
      <span className="leading-none">
        <span className={`block font-serif text-xl ${inverted ? "text-ivory" : "text-ink"} md:text-2xl`}>
          SoulSanchari
        </span>
        <span
          className={`hidden text-[0.55rem] uppercase tracking-[0.18em] sm:block ${
            inverted ? "text-brass" : "text-rust"
          }`}
        >
          Journeys That Stay With You
        </span>
      </span>
    </Link>
  );
}
