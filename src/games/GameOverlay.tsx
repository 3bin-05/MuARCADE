import { useEffect, useState } from 'react';
import { GAMES } from './registry';
import { useSession } from '../state/session';

export function GameOverlay({ machineId, onClose }: { machineId: string; onClose: () => void }) {
  const game = GAMES[machineId];
  const { submitScore, best } = useSession();
  const [run, setRun] = useState(0);
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!game) return null;

  const Component = game.Component;
  const sessionBest = best[machineId] ?? 0;

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-obsidian/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-8 sm:py-10">
        <header className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="eyebrow">{game.tagline}</p>
            <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">{game.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-sm border border-white/15 px-4 py-2 text-[0.65rem] uppercase tracking-[0.24em] text-warm transition hover:border-amber/50 hover:text-cream"
          >
            Exit game
          </button>
        </header>

        <section className="rounded-sm border border-amber/20 bg-graphite/70 p-5 sm:p-8">
          <Component key={run} onFinish={(value) => { setScore(value); submitScore(machineId, value); }} />
        </section>

        <footer className="flex flex-col gap-4 border-t border-white/10 pt-4 text-sm text-warm sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>{game.description}</p>
            <p className="text-xs text-warm/80">
              Controls: {game.controls.join(' · ')} · Creator: {game.creator}
            </p>
            <p className="text-xs text-honey/80">
              {score !== null ? `This run: ${score}` : 'Run in progress'} · Best today: {sessionBest}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setRun((value) => value + 1);
                setScore(null);
              }}
              className="rounded-sm border border-white/15 px-4 py-2 text-[0.65rem] uppercase tracking-[0.22em] text-warm transition hover:border-amber/50 hover:text-cream"
            >
              Restart
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-sm bg-amber px-4 py-2 text-[0.65rem] uppercase tracking-[0.22em] text-obsidian transition hover:bg-honey"
            >
              Back to arcade
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
