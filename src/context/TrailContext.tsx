import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from 'react';

export interface Rider {
  id: string;
  name: string;
  trail: string;
  startedAt: string;
  lastPos?: [number, number];
  sos?: boolean; // ✅ Nueva propiedad
}

interface TrailCtxValue {
  activeRiders: Rider[];
  addRider: (r: Rider) => void;
  updateRider: (id: string, pos: [number, number]) => void;
  removeRider: (id: string) => void;
  toggleSOS: (id: string) => void; // ✅ Nueva función expuesta
}

const TrailContext = createContext<TrailCtxValue | null>(null);

export const useTrail = () => {
  const ctx = useContext(TrailContext);
  if (!ctx) throw new Error('useTrail must be inside TrailProvider');
  return ctx;
};

export const TrailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeRiders, setActiveRiders] = useState<Rider[]>(() => {
    const saved = localStorage.getItem('activeRiders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('activeRiders', JSON.stringify(activeRiders));
  }, [activeRiders]);

  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === 'activeRiders' && e.newValue) {
        setActiveRiders(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const addRider = useCallback(
    (r: Rider) =>
      setActiveRiders(prev =>
        prev.some(x => x.id === r.id) ? prev : [...prev, r]
      ),
    []
  );

  const updateRider = useCallback(
    (id: string, pos: [number, number]) =>
      setActiveRiders(prev =>
        prev.map(r =>
          r.id === id
            ? { ...r, lastPos: pos }
            : r
        )
      ),
    []
  );

  const removeRider = useCallback(
    (id: string) =>
      setActiveRiders(prev => prev.filter(r => r.id !== id)),
    []
  );

  const toggleSOS = useCallback(
    (id: string) =>
      setActiveRiders(prev =>
        prev.map(r =>
          r.id === id
            ? { ...r, sos: !r.sos }
            : r
        )
      ),
    []
  );

  return (
    <TrailContext.Provider value={{ activeRiders, addRider, updateRider, removeRider, toggleSOS }}>
      {children}
    </TrailContext.Provider>
  );
};
