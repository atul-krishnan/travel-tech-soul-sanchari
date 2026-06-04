import Link from "next/link";
import type { ArticlePlanningSnapshot, ResourceGuide } from "@/lib/content";

type ArticlePlanProps = {
  plan: ArticlePlanningSnapshot;
  resource?: ResourceGuide;
};

export function ArticlePlan({ plan, resource }: ArticlePlanProps) {
  const facts = [
    ["Best for", plan.bestFor],
    ["Avoid if", plan.avoidIf],
    ["Ideal duration", plan.idealDuration],
    ["Best season", plan.bestSeason],
    ["Budget", plan.budget],
    ["Transport", plan.transport],
  ];

  return (
    <aside className="not-prose rounded-lg border border-brass/35 bg-white p-6 shadow-sm">
      <p className="text-xs font-bold uppercase text-rust">Quick plan</p>
      <h2 className="mt-2 font-serif text-3xl leading-tight text-ink">
        Decide faster before you start reading deeply.
      </h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label} className="rounded-lg bg-mist/60 p-4">
            <p className="text-xs font-bold uppercase text-forest/70">{label}</p>
            <p className="mt-2 text-sm leading-6 text-ink/72">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-lg bg-forest p-5 text-ivory">
        <p className="text-xs font-bold uppercase text-brass">Honest decision</p>
        <p className="mt-2 text-base leading-7 text-ivory/82">{plan.decision}</p>
      </div>
      <div className="mt-5 grid gap-3">
        <p className="text-sm font-bold text-forest">Next steps</p>
        <ul className="grid gap-2 text-sm leading-6 text-ink/70">
          {plan.nextSteps.map((step) => (
            <li key={step}>- {step}</li>
          ))}
        </ul>
      </div>
      {resource ? (
        <Link
          href={`/resources/${resource.slug}`}
          className="mt-6 inline-flex rounded-full bg-brass px-5 py-3 text-sm font-bold text-ink transition hover:bg-forest hover:text-ivory"
        >
          Use companion resource
        </Link>
      ) : null}
    </aside>
  );
}
