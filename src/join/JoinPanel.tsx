import { JOIN_URL, JOIN_URL_IS_PLACEHOLDER } from '../config';

export function JoinPanel({
  onClose,
  onEnterArcade,
  closeLabel = 'Back to the district',
}: {
  onClose: () => void;
  onEnterArcade: () => void;
  closeLabel?: string;
}) {
  return (
    <section className="w-full rounded-sm border border-amber/25 bg-charcoal/85 p-6 shadow-gold sm:p-10">
      <p className="eyebrow">The final destination</p>
      <h2 className="mt-4 font-display text-3xl leading-tight text-cream sm:text-4xl">
        Your next adventure starts here.
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-warm sm:text-base">
        Interested in creating games, exploring game development or learning something new? Join the μLearn SBCE
        Game Development Learning Circle. It is a community that learns, builds and creates together.
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <a
          href={JOIN_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center justify-center rounded-sm bg-amber px-6 py-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-obsidian transition hover:bg-honey"
        >
          Join the Game Dev LC
        </a>
        <button
          type="button"
          onClick={onEnterArcade}
          className="inline-flex items-center justify-center rounded-sm border border-amber/40 px-6 py-3 text-[0.7rem] uppercase tracking-[0.24em] text-honey transition hover:border-honey hover:bg-amber/10"
        >
          Enter the arcade
        </button>
      </div>

      {JOIN_URL_IS_PLACEHOLDER && (
        <p className="mt-5 text-xs text-warm/80">
          The joining link is not set yet. Ask any LC member for the WhatsApp invite, or set it in{' '}
          <code className="text-honey/90">src/config.ts</code>.
        </p>
      )}

      <button
        type="button"
        onClick={onClose}
        className="mt-6 text-[0.65rem] uppercase tracking-[0.22em] text-warm/70 transition hover:text-cream"
      >
        ← {closeLabel}
      </button>
    </section>
  );
}
