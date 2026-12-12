import { GAMES } from '../games/registry';
import { useSession } from '../state/session';

export function Fallback({ onPlay, onJoin, onExit }: { onPlay: (id: string) => void; onJoin: () => void; onExit: () => void }) {
  const { best } = useSession();

  return (
    <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <div className="flex items-center justify-between">
        <p className="eyebrow">Corridor mode</p>
        <button
          type="button"
          onClick={onExit}
          className="rounded-sm border border-white/15 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.22em] text-warm transition hover:border-amber/50 hover:text-cream"
        >
          Leave
        </button>
      </div>

      <p className="text-sm text-warm">
        3D is not available on this device right now. The machines are still here. Pick one.
      </p>

      <ul className="space-y-3">
        {Object.values(GAMES).map((game) => (
          <li key={game.id} className="rounded-sm border border-amber/20 bg-graphite/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl text-cream">{game.title}</h2>
                <p className="text-xs uppercase tracking-[0.2em] text-warm/80">{game.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => onPlay(game.id)}
                className="rounded-sm bg-amber px-4 py-2 text-[0.65rem] uppercase tracking-[0.22em] text-obsidian transition hover:bg-honey"
              >
                Play
              </button>
            </div>
            <p className="mt-2 text-sm text-warm">{game.description}</p>
            <p className="mt-1 text-xs text-honey/80">Best today: {best[game.id] ?? 0}</p>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onJoin}
        className="rounded-sm border border-amber/40 px-4 py-3 text-xs uppercase tracking-[0.24em] text-honey transition hover:bg-amber/10"
      >
        Go to the Learning Circle lounge
      </button>
    </div>
  );
}
