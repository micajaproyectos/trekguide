import React, { useState, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import CenterButton from './CenterButton';
import { useTrail, Rider } from '../context/TrailContext';
import { dummyRoute } from '../data/dummyRoute';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet'; // ✅ Leaflet importado para el ícono
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// ✅ Configurar ícono por defecto
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// ✅ Ícono personalizado SOS
const sosIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/564/564619.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

// Haversine para distancia (km)
const toRad = (deg: number) => (deg * Math.PI) / 180;
const haversine = ([lat1, lon1]: [number, number], [lat2, lon2]: [number, number]) => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export default function Seguimiento() {
  const navigate = useNavigate();
  const { activeRiders, updateRider, removeRider, toggleSOS } = useTrail();
  const [elapsed, setElapsed] = useState(0);
  const [traveled, setTraveled] = useState(0);
  const [recordedPath, setRecordedPath] = useState<[number, number][]>([]);

  const rider: Rider | undefined = activeRiders[0];

  const totalDistance = dummyRoute.reduce((sum, pt, i, arr) => {
    if (i === 0) return 0;
    return sum + haversine(arr[i - 1], pt);
  }, 0);

  useEffect(() => {
    if (!rider) return;
    const watcher = navigator.geolocation.watchPosition(
      pos => {
        const { latitude, longitude } = pos.coords;
        updateRider(rider.id, [latitude, longitude]);
      },
      err => console.error(err),
      { enableHighAccuracy: true }
    );
    return () => navigator.geolocation.clearWatch(watcher);
  }, [rider, updateRider]);

  useEffect(() => {
    if (!rider) return;
    const startTime = new Date(rider.startedAt).getTime();
    const timer = setInterval(() => {
      const now = Date.now();
      setElapsed(Math.floor((now - startTime) / 1000));
      if (rider.lastPos) {
        setTraveled(haversine(dummyRoute[0], rider.lastPos));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [rider]);

  // Guardar historial de posiciones en localStorage
  useEffect(() => {
    if (!rider || !rider.lastPos) return;
    const key = `track-${rider.id}`;
    const stored = localStorage.getItem(key);
    const history: [number, number, number][] = stored ? JSON.parse(stored) : [];
    // Evitar guardar duplicados (solo si cambió la posición)
    const lastSaved = history[history.length - 1];
    const current = [...rider.lastPos, Date.now()] as [number, number, number];
    if (!lastSaved || lastSaved[0] !== current[0] || lastSaved[1] !== current[1]) {
      history.push(current);
      localStorage.setItem(key, JSON.stringify(history));
    }
  }, [rider?.lastPos]);

  // Cargar el historial desde localStorage cada vez que se actualiza la posición
  useEffect(() => {
    if (!rider) return;
    const key = `track-${rider.id}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      const data: [number, number, number][] = JSON.parse(stored);
      const path = data.map(([lat, lon]) => [lat, lon]) as [number, number][];
      setRecordedPath(path);
    }
  }, [rider?.lastPos]);

  if (!rider) {
    return <p className="text-center mt-6 text-gray-400">No hay ruta activa.</p>;
  }

  const { id, lastPos, startedAt, trail, sos } = rider;

  const handleStop = () => {
    removeRider(id);
    sessionStorage.removeItem('riderId');
    navigate('/');
  };

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600).toString().padStart(2, '0');
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 space-y-2 bg-white dark:bg-gray-800">
        <h2 className="text-xl font-bold">📍 Seguimiento: {trail}</h2>
        <div className="flex gap-4 text-sm text-gray-700 dark:text-gray-300">
          <div>⏱️ {formatTime(elapsed)}</div>
          <div>🚶 {traveled.toFixed(2)} km</div>
          <div>🏁 {(totalDistance - traveled).toFixed(2)} km restantes</div>
        </div>

        <button
          onClick={handleStop}
          className="mt-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
        >
          Interrumpir Ruta
        </button>

        <button
          onClick={() => toggleSOS(id)}
          className={`mt-2 px-4 py-2 rounded-lg font-medium transition ${
            sos
              ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
              : 'bg-yellow-200 hover:bg-yellow-300 text-yellow-900'
          }`}
        >
          {sos ? 'Cancelar SOS' : 'Enviar SOS'}
        </button>
      </div>

      <MapContainer center={dummyRoute[0]} zoom={15} style={{ height: '400px' }}>
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Polyline positions={dummyRoute} color="blue" />
        {recordedPath.length > 1 && (
          <Polyline positions={recordedPath} color="red" weight={4} />
        )}
        {lastPos && (
          <>
            <Polyline positions={[dummyRoute[0], lastPos]} dashArray="4" color="red" />
            <Marker position={lastPos || dummyRoute[0]} />
          </>
        )}

        {sos && lastPos && (
          <Marker position={lastPos} icon={sosIcon}>
            <Popup>
              <span className="text-red-600 font-semibold">🚨 SOS Activado</span>
            </Popup>
          </Marker>
        )}

        <CenterButton />
      </MapContainer>
    </div>
  );
}
