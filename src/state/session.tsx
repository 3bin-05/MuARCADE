import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type SessionValue = {
  visited: string[];
  played: string[];
  best: Record<string, number>;
  markVisited: (machineId: string) => void;
  submitScore: (machineId: string, score: number) => void;
};

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [visited, setVisited] = useState<string[]>([]);
  const [played, setPlayed] = useState<string[]>([]);
  const [best, setBest] = useState<Record<string, number>>({});

  const markVisited = useCallback((machineId: string) => {
    setVisited((list) => (list.includes(machineId) ? list : [...list, machineId]));
  }, []);

  const submitScore = useCallback((machineId: string, score: number) => {
    setPlayed((list) => (list.includes(machineId) ? list : [...list, machineId]));
    setBest((map) => ({ ...map, [machineId]: Math.max(map[machineId] ?? 0, score) }));
  }, []);

  const value = useMemo(
    () => ({ visited, played, best, markVisited, submitScore }),
    [visited, played, best, markVisited, submitScore],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error('useSession must be used inside SessionProvider');
  return value;
}
