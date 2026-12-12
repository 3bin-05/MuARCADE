import { JoinPanel } from './JoinPanel';

export function JoinPage({ onBack, onEnterArcade }: { onBack: () => void; onEnterArcade: () => void }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-obsidian">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(232,155,45,0.16),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-amber/10 to-transparent" />

      <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-10">
        <button type="button" onClick={onBack} className="font-display text-xl tracking-[0.18em] text-cream">
          μARCADE
        </button>
        <span className="text-[0.6rem] uppercase tracking-[0.28em] text-warm/70">μLearn · SBCE</span>
      </header>

      <main className="relative z-10 mx-auto flex min-h-[75vh] w-full max-w-2xl items-center px-5 pb-16 sm:px-10">
        <JoinPanel onClose={onBack} onEnterArcade={onEnterArcade} closeLabel="Back to the landing page" />
      </main>
    </div>
  );
}
