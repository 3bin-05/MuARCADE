import { useEffect, useRef, useState } from 'react';
import type { GameProps } from './types';

const ROUNDS = 5;
const RUN_DURATION = 1150;

type Phase = 'idle' | 'running' | 'feedback' | 'done';
type Result = { label: string; points: number };

function grade(distance: number): Result {
  const points = distance > 0.35 ? 0 : Math.round(100 * (1 - distance / 0.35));
  if (distance <= 0.09) return { label: 'PERFECT', points: 100 };
  if (distance <= 0.18) return { label: 'GREAT', points };
  if (distance <= 0.35) return { label: 'GOOD', points };
  return { label: 'MISS', points: 0 };
}

export function ReflexGame({ onFinish }: GameProps) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [pos, setPos] = useState(0.5);
  const [runId, setRunId] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const posRef = useRef(0.5);

  const last = results[results.length - 1];
  const total = results.reduce((sum, result) => sum + result.points, 0);

  useEffect(() => {
    if (phase !== 'running') return;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const cycle = ((now - start) / RUN_DURATION) % 2;
      const value = cycle <= 1 ? cycle : 2 - cycle;
      posRef.current = value;
      setPos(value);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, runId]);

  useEffect(() => {
    if (phase !== 'feedback') return;
    const timer = window.setTimeout(() => {
      setPhase('running');
      setRunId((id) => id + 1);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const start = () => {
    setResults([]);
    setPhase('running');
    setRunId((id) => id + 1);
  };

  const strike = () => {
    if (phase !== 'running') return;
    const result = grade(Math.abs(posRef.current - 0.5));
    const next = [...results, result];
    setResults(next);
    if (next.length >= ROUNDS) {
      setPhase('done');
      onFinish(next.reduce((sum, item) => sum + item.points, 0));
    } else {
      setPhase('feedback');
    }
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === 'Space' || event.key === 'Enter') {
        event.preventDefault();
        if (phase === 'idle' || phase === 'done') start();
        else strike();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex w-full items-center justify-between text-xs uppercase tracking-[0.24em] text-warm">
        <span>Round {Math.min(results.length + (phase === 'done' ? 0 : 1), ROUNDS)} / {ROUNDS}</span>
        <span>Score {total}</span>
      </div>

      <div className="relative h-20 w-full overflow-hidden rounded-sm border border-white/10 bg-graphite">
        <div className="absolute inset-y-0 left-[41%] w-[18%] border-x border-amber/60 bg-amber/15" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-amber/40" />
        <div
          className="absolute inset-y-2 w-[3px] -translate-x-1/2 bg-cream shadow-[0_0_14px_2px_rgba(240,192,120,0.7)]"
          style={{ left: `${pos * 100}%` }}
        />
      </div>

      <div className="flex h-6 items-center text-sm tracking-[0.2em]">
        {phase === 'feedback' && last && (
          <span className={last.points > 0 ? 'text-honey' : 'text-warm/70'}>
            {last.label} · +{last.points}
          </span>
        )}
        {phase === 'running' && <span className="text-warm/70">Stop the light inside the gold zone.</span>}
      </div>

      {phase === 'idle' && (
        <button
          type="button"
          onClick={start}
          className="rounded-sm bg-amber px-8 py-3 text-sm font-medium uppercase tracking-[0.22em] text-obsidian transition hover:bg-honey"
        >
          Start run
        </button>
      )}

      {(phase === 'running' || phase === 'feedback') && (
        <button
          type="button"
          onClick={strike}
          disabled={phase !== 'running'}
          className="w-full max-w-xs rounded-sm border border-amber/60 bg-amber/15 px-8 py-4 text-sm font-medium uppercase tracking-[0.22em] text-cream transition hover:bg-amber/25 disabled:opacity-40"
        >
          Strike (space)
        </button>
      )}

      {phase === 'done' && (
        <div className="flex flex-col items-center gap-4">
          <p className="font-display text-3xl text-cream">
            {total} <span className="text-base text-warm">/ {ROUNDS * 100}</span>
          </p>
          <p className="text-sm text-warm">
            {total >= 400 ? 'Steady hand. The lounge is that way.' : total >= 200 ? 'Good eye. Try one more run.' : 'Slow is smooth. Watch the centre line.'}
          </p>
          <button
            type="button"
            onClick={start}
            className="rounded-sm border border-amber/50 px-6 py-2.5 text-xs uppercase tracking-[0.24em] text-honey transition hover:bg-amber/10"
          >
            Play again
          </button>
        </div>
      )}
    </div>
  );
}
