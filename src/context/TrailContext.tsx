import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from 'react';
import { haversineDistance } from '../utils/distanceUtils';
import { dummyRoute } from '../data/dummyRoute';

export interface Rider {
  id: string;
  name: string;
  trail: string;
  startedAt: string;
  lastPos?: [number, number];
  sos?: boolean;
}

interface TrailCtxValue {
  activeRiders: Rider[];
  addRider: (r: Rider) => void;
  updateRider: (id: string, pos: [number, number]) => void;
  removeRider: (id: string) => void;
  toggleSOS: (id: string) => void;
  agregarRiderFicticio: (rider: { name: string; lat: number; lng: number }) => void; // ✅ agregado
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

  // ✅ Autoalerta por desvío del sendero
  useEffect(() => {
    const checkForDeviation = () => {
      activeRiders.forEach(rider => {
        if (!rider.lastPos) return;
        const distances = dummyRoute.map(routePoint =>
          haversineDistance(rider.lastPos!, routePoint)
        );
        const minDistance = Math.min(...distances);
        if (minDistance > 60) {
          console.warn(`⚠️ ${rider.name} se ha desviado del sendero (${Math.round(minDistance)} m)`);
        }
      });
    };
    const interval = setInterval(checkForDeviation, 10000);
    return () => clearInterval(interval);
  }, [activeRiders]);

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

  const toggleSOS = useCallback((id: string) => {
    setActiveRiders(prev => {
      const updated = prev.map(r =>
        r.id === id
          ? { ...r, sos: !r.sos }
          : r
      );

      const rider = prev.find(r => r.id === id);

      if (rider && !rider.sos && rider.lastPos) {
        const mockRiders = [
          {
            id: "mock-luis",
            name: "Luis Soto",
            trail: "Cercano",
            startedAt: new Date().toISOString(),
            lastPos: rider.lastPos,
            sos: true
          },
          {
            id: "mock-maria",
            name: "María Fuentes",
            trail: "Cercano",
            startedAt: new Date().toISOString(),
            lastPos: rider.lastPos,
            sos: true
          }
        ];

        const hasLuis = prev.some(r => r.id === "mock-luis");
        const hasMaria = prev.some(r => r.id === "mock-maria");

        return [
          ...updated,
          ...(hasLuis ? [] : [mockRiders[0]]),
          ...(hasMaria ? [] : [mockRiders[1]])
        ];
      }

      if (rider && rider.sos) {
        return updated.filter(r =>
          r.id !== "mock-luis" && r.id !== "mock-maria"
        );
      }

      return updated;
    });
  }, []);

  // ✅ Función agregada para AdminPanel (simular rider)
  const agregarRiderFicticio = useCallback(
    (rider: { name: string; lat: number; lng: number }) => {
      const nuevo: Rider = {
        id: `mock-${Date.now()}`,
        name: rider.name,
        trail: "Simulado",
        startedAt: new Date().toISOString(),
        lastPos: [rider.lat, rider.lng],
        sos: false
      };
      setActiveRiders(prev => [...prev, nuevo]);
    },
    []
  );

  return (
    <TrailContext.Provider value={{
      activeRiders,
      addRider,
      updateRider,
      removeRider,
      toggleSOS,
      agregarRiderFicticio
    }}>
      {children}
    </TrailContext.Provider>
  );
};


