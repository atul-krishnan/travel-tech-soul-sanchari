import type { Faq } from "@/lib/content";

// Renders a frequently-asked-questions block and emits FAQPage structured
// data. Google can use FAQPage schema to show expandable Q&A in search results.
export function FaqSection({ faqs }: { faqs: Faq[] }) {
  if (!faqs.length) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="not-prose mt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="text-xs font-bold uppercase text-rust">Common questions</p>
      <h2 className="mt-2 font-serif text-3xl leading-tight text-ink">
        Frequently asked questions
      </h2>
      <div className="mt-6 grid gap-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="rounded-lg border border-black/10 bg-white p-5 shadow-sm"
          >
            <summary className="cursor-pointer text-base font-bold text-forest">
              {faq.question}
            </summary>
            <p className="mt-3 text-sm leading-7 text-ink/70">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
