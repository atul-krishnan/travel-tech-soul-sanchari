import Link from "next/link";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  href?: string;
  action?: string;
};

export function SectionHeading({ eyebrow, title, text, href, action }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? (
          <p className="text-xs font-bold uppercase text-rust">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-2 font-serif text-3xl leading-tight text-ink md:text-5xl">
          {title}
        </h2>
        {text ? <p className="mt-4 text-base leading-8 text-ink/68">{text}</p> : null}
      </div>
      {href && action ? (
        <Link
          href={href}
          className="inline-flex w-fit rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink transition hover:border-rust hover:text-rust"
        >
          {action}
        </Link>
      ) : null}
    </div>
  );
}

