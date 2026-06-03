import Image from "next/image";
import Link from "next/link";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3">
      <Image
        src="/soul-sanchari-mark.svg"
        alt=""
        width="48"
        height="48"
        className="h-12 w-12 rounded-full shadow-sm"
      />
      <span className="leading-none">
        <span className={`block font-serif text-xl ${inverted ? "text-ivory" : "text-ink"}`}>
          Soul Sanchari
        </span>
        <span className={`block text-[0.62rem] uppercase ${inverted ? "text-brass" : "text-rust"}`}>
          Roads. Cultures. Stories.
        </span>
      </span>
    </Link>
  );
}
