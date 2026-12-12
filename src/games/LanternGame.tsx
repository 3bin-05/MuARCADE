import { useEffect, useRef, useState } from 'react';
import type { GameProps } from './types';

const PADS = [
  { id: 0, label: 'Amber', color: '#E89B2D' },
  { id: 1, label: 'Honey', color: '#F0C078' },
  { id: 2, label: 'Sakura', color: '#E8B4A0' },
  { id: 3, label: 'Violet', color: '#9B6B9E' },
];

const MAX_LENGTH = 8;

type Phase = 'idle' | 'show' | 'input' | 'wait' | 'won' | 'lost';

function randomPad() {
  return Math.floor(Math.random() * PADS.length);
}

export function LanternGame({ onFinish }: GameProps) {
  const [sequence, setSequence] = useState<number[]>([]);
  const [phase, setPhase] = useState<Phase>('idle');
  const [active, setActive] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const finished = useRef(false);

  const cleared = Math.max(0, sequence.length - 1);
  const score = (phase === 'won' ? MAX_LENGTH : cleared) * 120;

  useEffect(() => {
    if (phase !== 'show' || sequence.length === 0) return;
    const timers: number[] = [];

    sequence.forEach((pad, index) => {
      timers.push(
        window.setTimeout(() => setActive(pad), 600 + index * 620),
        window.setTimeout(() => setActive(null), 600 + index * 620 + 380),
      );
    });

    timers.push(
      window.setTimeout(() => {
        setStep(0);
        setPhase('input');
      }, 600 + sequence.length * 620 + 120),
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [phase, sequence]);

  useEffect(() => {
    if (phase !== 'wait') return;
    const timer = window.setTimeout(() => {
      setSequence((seq) => [...seq, randomPad()]);
      setPhase('show');
    }, 700);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if ((phase === 'won' || phase === 'lost') && !finished.current) {
      finished.current = true;
      onFinish(score);
    }
  }, [phase, score, onFinish]);

  const begin = () => {
    finished.current = false;
    setSequence([randomPad()]);
    setPhase('show');
    setStep(0);
  };

  const press = (padId: number) => {
    if (phase !== 'input') return;

    if (padId !== sequence[step]) {
      setPhase('lost');
      return;
    }

    if (step + 1 === sequence.length) {
      if (sequence.length >= MAX_LENGTH) {
        setPhase('won');
        return;
      }
      setPhase('wait');
      return;
    }

    setStep(step + 1);
  };

  const status =
    phase === 'show'
      ? 'Watch the lanterns.'
      : phase === 'input'
        ? `Repeat the pattern · ${step} / ${sequence.length}`
        : phase === 'wait'
          ? 'Good. One more lantern.'
          : phase === 'won'
            ? 'Every lantern remembered.'
            : phase === 'lost'
              ? 'The pattern broke.'
              : 'Four lanterns. One order. Watch it once.';

  return (
    <div className="flex flex-col items-center gap-7">
      <div className="flex w-full items-center justify-between text-xs uppercase tracking-[0.24em] text-warm">
        <span>Length {Math.max(1, sequence.length)} / {MAX_LENGTH}</span>
        <span>Score {phase === 'idle' ? 0 : score}</span>
      </div>

      <p className="min-h-6 text-center text-sm text-cream/80" aria-live="polite">
        {status}
      </p>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {PADS.map((pad) => (
          <button
            key={pad.id}
            type="button"
            onClick={() => press(pad.id)}
            disabled={phase !== 'input'}
            aria-label={pad.label}
            className="h-24 w-24 rounded-sm border transition disabled:cursor-default sm:h-28 sm:w-28"
            style={{
              borderColor: active === pad.id ? pad.color : 'rgba(255,255,255,0.12)',
              backgroundColor: active === pad.id ? `${pad.color}44` : 'rgba(28,28,31,0.9)',
              boxShadow: active === pad.id ? `0 0 34px -4px ${pad.color}` : 'none',
              opacity: phase === 'input' || phase === 'show' ? 1 : 0.7,
            }}
          >
            <span className="block text-[0.6rem] uppercase tracking-[0.22em]" style={{ color: pad.color }}>
              {pad.label}
            </span>
          </button>
        ))}
      </div>

      {phase === 'idle' && (
        <button
          type="button"
          onClick={begin}
          className="rounded-sm bg-amber px-8 py-3 text-sm font-medium uppercase tracking-[0.22em] text-obsidian transition hover:bg-honey"
        >
          Light the lanterns
        </button>
      )}

      {(phase === 'won' || phase === 'lost') && (
        <div className="flex flex-col items-center gap-4">
          <p className="font-display text-3xl text-cream">
            {score} <span className="text-base text-warm">points</span>
          </p>
          <p className="max-w-xs text-center text-sm text-warm">
            {phase === 'won' ? 'You remembered all eight. Rare focus.' : `You held ${cleared} pattern${cleared === 1 ? '' : 's'}. Try again.`}
          </p>
          <button
            type="button"
            onClick={begin}
            className="rounded-sm border border-amber/50 px-6 py-2.5 text-xs uppercase tracking-[0.24em] text-honey transition hover:bg-amber/10"
          >
            Play again
          </button>
        </div>
      )}
    </div>
  );
}
