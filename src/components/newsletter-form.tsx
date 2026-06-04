type NewsletterFormProps = {
  source?: string;
  leadMagnet?: string;
  compact?: boolean;
};

// The Sanchari Letter is not live yet. Until a real email provider is connected,
// we intentionally show a "coming soon" note rather than a form that would
// silently collect addresses with nowhere to send them.
export function NewsletterForm({ compact = false }: NewsletterFormProps) {
  return (
    <div
      className={
        compact
          ? "rounded-lg border border-brass/25 bg-forest p-6 text-ivory shadow-sm"
          : "rounded-lg border border-brass/25 bg-forest p-8 text-ivory shadow-sm md:p-10"
      }
    >
      <p className="text-xs font-bold uppercase text-brass">The Sanchari Letter</p>
      <h2
        className={
          compact
            ? "mt-2 max-w-2xl font-serif text-3xl leading-tight text-ivory"
            : "mt-3 max-w-4xl font-serif text-4xl leading-tight text-ivory md:text-5xl"
        }
      >
        Roads, culture notes and seasonal guides — coming soon.
      </h2>
      <p className={compact ? "mt-4 max-w-2xl text-sm leading-7 text-ivory/76" : "mt-5 max-w-3xl text-base leading-8 text-ivory/76"}>
        We are getting the newsletter ready. Soon you will be able to sign up for
        slow travel notes, route guides, and seasonal advice for Indian
        travellers. In the meantime, explore the stories and save the ones you
        want to come back to.
      </p>
    </div>
  );
}
