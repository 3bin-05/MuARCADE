import { useState, type ReactNode } from 'react';
import { Landing } from './landing/Landing';
import { Arcade } from './arcade/Arcade';
import { JoinPage } from './join/JoinPage';
import { SessionProvider } from './state/session';

type View = 'landing' | 'arcade' | 'join';

function viewFromHash(): View {
  if (window.location.hash === '#arcade') return 'arcade';
  if (window.location.hash === '#join') return 'join';
  return 'landing';
}

export default function App(): ReactNode {
  const [view, setView] = useState<View>(viewFromHash);

  return (
    <SessionProvider>
      {view === 'landing' && <Landing onEnter={() => setView('arcade')} onJoin={() => setView('join')} />}
      {view === 'arcade' && <Arcade onExit={() => setView('landing')} />}
      {view === 'join' && (
        <JoinPage onBack={() => setView('landing')} onEnterArcade={() => setView('arcade')} />
      )}
    </SessionProvider>
  );
}
