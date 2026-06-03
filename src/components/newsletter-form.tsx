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
    <div className={compact ? "rounded-lg bg-forest p-6 text-ivory" : "rounded-lg bg-forest p-8 text-ivory shadow-sm"}>
      <p className="text-xs font-bold uppercase text-brass">The Sanchari Letter</p>
      <h2 className={compact ? "mt-2 font-serif text-3xl" : "mt-3 font-serif text-5xl leading-none"}>
        Roads, culture notes and seasonal guides — coming soon.
      </h2>
      <p className="mt-4 text-sm leading-7 text-ivory/72">
        We are getting the newsletter ready. Soon you will be able to sign up for
        slow travel notes, route guides, and seasonal advice for Indian
        travellers. In the meantime, explore the stories and save the ones you
        want to come back to.
      </p>
    </div>
  );
}
