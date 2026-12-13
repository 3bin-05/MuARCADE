import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from './Scene';
import { Player, type Nearby } from './FirstPerson';
import { Fallback } from './Fallback';
import { GameOverlay } from '../games/GameOverlay';
import { JoinPanel } from '../join/JoinPanel';
import { MACHINES } from '../data/machines';
import { MOVE_INPUT, look, lookMouse } from './player';
import { useSession } from '../state/session';

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function MoveButton({
  label,
  input,
  glyph,
}: {
  label: string;
  input: 'forward' | 'back' | 'left' | 'right';
  glyph: string;
}) {
  const set = (value: boolean) => {
    MOVE_INPUT[input] = value;
  };

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(event) => {
        event.preventDefault();
        set(true);
      }}
      onPointerUp={() => set(false)}
      onPointerLeave={() => set(false)}
      onPointerCancel={() => set(false)}
      onContextMenu={(event) => event.preventDefault()}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-sm text-cream/80 backdrop-blur-sm active:border-amber/60 active:text-honey"
    >
      {glyph}
    </button>
  );
}

export function Arcade({ onExit }: { onExit: () => void }) {
  const [near, setNear] = useState<Nearby>(null);
  const [section, setSection] = useState('Street Entrance');
  const [active, setActive] = useState<string | null>(null);
  const [showJoin, setShowJoin] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [webgl] = useState(hasWebGL);
  const [reduced, setReduced] = useState(() => window.matchMedia('(pointer: coarse)').matches);
  const [mouseLook] = useState(() => window.matchMedia('(pointer: fine)').matches);
  const [locked, setLocked] = useState(false);
  const { visited, markVisited } = useSession();
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const surface = useRef<HTMLDivElement | null>(null);

  /** Click the scene to take the mouse, like Minecraft. Esc gives it back. */
  const grabMouse = () => {
    if (!mouseLook || active || showJoin) return;
    const canvas = surface.current?.querySelector('canvas');
    if (!canvas || document.pointerLockElement === canvas) return;
    try {
      const result = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      if (result && typeof result.catch === 'function') result.catch(() => {});
    } catch {
      /* The browser refused the lock. The pointer hint stays visible. */
    }
  };

  useEffect(() => {
    const onChange = () => setLocked(Boolean(document.pointerLockElement));
    document.addEventListener('pointerlockchange', onChange);
    return () => document.removeEventListener('pointerlockchange', onChange);
  }, []);

  useEffect(() => {
    if (!locked) return;
    const onMove = (event: MouseEvent) => lookMouse(event.movementX, event.movementY);
    document.addEventListener('mousemove', onMove);
    return () => document.removeEventListener('mousemove', onMove);
  }, [locked]);

  useEffect(() => {
    if ((active || showJoin) && document.pointerLockElement) document.exitPointerLock();
  }, [active, showJoin]);

  const openMachine = (id: string) => {
    const machine = MACHINES.find((item) => item.id === id);
    if (!machine) return;
    if (!machine.playable) {
      setToast('This slot waits for the next LC game.');
      window.setTimeout(() => setToast(null), 2400);
      return;
    }
    markVisited(id);
    setActive(id);
  };

  const activate = () => {
    if (!near) return;
    if (near.kind === 'join') setShowJoin(true);
    else openMachine(near.id);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (active || showJoin) return;
      if (event.key.toLowerCase() === 'e') activate();
      if (event.key === 'Escape') {
      if (document.pointerLockElement) return;
      onExit();
    }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).tagName !== 'CANVAS') return;
    if (mouseLook && event.pointerType === 'mouse') {
      grabMouse();
      return;
    }
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    look(event.clientX - current.x, event.clientY - current.y);
    current.x = event.clientX;
    current.y = event.clientY;
  };

  const onPointerUp = () => {
    drag.current = null;
  };

  const fallback = <Fallback onPlay={openMachine} onJoin={() => setShowJoin(true)} onExit={onExit} />;

  return (
    <div className="fixed inset-0 overflow-hidden bg-obsidian">
      {webgl ? (
        <div
          ref={surface}
          className="absolute inset-0 touch-none"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <SceneBoundary fallback={<div className="h-full overflow-y-auto">{fallback}</div>}>
            <Canvas
              dpr={reduced ? [1, 1.25] : [1, 1.75]}
              frameloop={active || showJoin ? 'never' : 'always'}
              gl={{ antialias: !reduced, powerPreference: 'high-performance' }}
              camera={{ fov: 68, near: 0.1, far: 90, position: [0, 1.62, 8.8] }}
              onCreated={({ gl }) => {
                gl.toneMappingExposure = 1.15;
              }}
            >
              <Scene reduced={reduced} onSelect={openMachine} visited={visited} />
              <Player onNearChange={setNear} onSectionChange={setSection} />
            </Canvas>
          </SceneBoundary>
        </div>
      ) : (
        <div className="absolute inset-0 overflow-y-auto">{fallback}</div>
      )}

      {/* HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 sm:p-5">
        <button
          type="button"
          onClick={onExit}
          className="pointer-events-auto rounded-sm border border-white/15 bg-obsidian/60 px-3 py-2 text-[0.6rem] uppercase tracking-[0.22em] text-warm backdrop-blur-sm transition hover:border-amber/50 hover:text-cream"
        >
          ← Leave
        </button>

        <div className="rounded-sm border border-white/10 bg-obsidian/55 px-3 py-2 text-center backdrop-blur-sm">
          <p className="text-[0.55rem] uppercase tracking-[0.28em] text-warm/70">μARCADE</p>
          <p className="text-[0.62rem] uppercase tracking-[0.2em] text-cream/90">{section}</p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={() => setReduced((value) => !value)}
            className="pointer-events-auto rounded-sm border border-white/15 bg-obsidian/60 px-3 py-2 text-[0.55rem] uppercase tracking-[0.2em] text-warm backdrop-blur-sm transition hover:border-amber/50 hover:text-cream"
          >
            {reduced ? 'Low detail' : 'High detail'}
          </button>
          <p className="text-[0.55rem] uppercase tracking-[0.2em] text-warm/60">Tried {visited.length}/2</p>
        </div>
      </div>

      {/* Interaction prompt */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-2 px-4 pb-[env(safe-area-inset-bottom)]">
        {toast && (
          <p className="rounded-sm border border-amber/30 bg-obsidian/80 px-4 py-2 text-xs tracking-[0.12em] text-honey">
            {toast}
          </p>
        )}

        {near && !active && !showJoin && (
          <button
            type="button"
            onClick={activate}
            className="pointer-events-auto rounded-sm border border-amber/50 bg-obsidian/80 px-5 py-3 text-[0.68rem] uppercase tracking-[0.22em] text-cream backdrop-blur-sm transition hover:border-amber hover:bg-amber/15"
          >
            {near.kind === 'join'
              ? 'Enter the Learning Circle lounge'
              : near.playable
                ? `Play ${near.title}`
                : `${near.title} · reserved`}
            <span className="ml-3 text-amber/80">E</span>
          </button>
        )}

        <p className="hidden text-[0.6rem] uppercase tracking-[0.22em] text-warm/60 sm:block">
          W A S D to walk · move the mouse to look · E to interact
        </p>
        <p className="text-[0.58rem] uppercase tracking-[0.2em] text-warm/50 sm:hidden">
          Drag to look · use the arrows to walk
        </p>
      </div>

      {/* Touch movement pad */}
      <div className="absolute bottom-24 right-4 z-20 grid grid-cols-3 gap-1.5 sm:hidden">
        <span />
        <MoveButton label="Walk forward" input="forward" glyph="▲" />
        <span />
        <MoveButton label="Step left" input="left" glyph="◀" />
        <MoveButton label="Walk back" input="back" glyph="▼" />
        <MoveButton label="Step right" input="right" glyph="▶" />
      </div>

      {/* Mouse look hint, desktop only */}
      {mouseLook && !locked && !active && !showJoin && (
        <button
          type="button"
          onClick={grabMouse}
          className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-white/15 bg-obsidian/70 px-5 py-3 text-[0.6rem] uppercase tracking-[0.22em] text-cream/80 backdrop-blur-sm transition hover:border-amber/60 hover:text-cream"
        >
          Click to look around
          <span className="mt-1 block text-[0.5rem] tracking-[0.18em] text-warm/60">Esc frees the cursor</span>
        </button>
      )}

      {active && <GameOverlay machineId={active} onClose={() => setActive(null)} />}
      {showJoin && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-obsidian/95 backdrop-blur-sm">
          <div className="mx-auto flex min-h-full w-full max-w-2xl items-center px-4 py-10">
            <JoinPanel onClose={() => setShowJoin(false)} onEnterArcade={() => setShowJoin(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
