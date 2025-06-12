import React from 'react';
import { useTrail } from '../context/TrailContext';
import RiderCard from '../components/RiderCard';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Función auxiliar para distancia entre dos puntos
const haversine = ([lat1, lon1]: [number, number], [lat2, lon2]: [number, number]) => {
  const toRad = (x: number) => (x * Math.PI) / 180;
  const R = 6371000; // radio en metros
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const Comunidad: React.FC = () => {
  const { activeRiders } = useTrail();

  const myRider = activeRiders[0]; // Simulamos que el primero es el usuario actual

  const nearbySOS = activeRiders
    .filter(r => r.sos && r.id !== myRider?.id && r.lastPos && myRider?.lastPos)
    .map(r => {
      const distance = haversine(r.lastPos!, myRider!.lastPos!);
      return { name: r.name, distance: Math.round(distance) };
    })
    .filter(r => r.distance < 500); // Mostrar si está a menos de 500 metros

  const userIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  const sosIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/833/833472.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  const mapCenter =
    myRider?.lastPos || [-33.45, -70.66]; // fallback Santiago

  return (
    <main className="pt-24 max-w-4xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2">
        <span role="img" aria-label="handshake">🤝</span> Comunidad activa
      </h2>

      {nearbySOS.length > 0 && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-900 p-4 mb-4 rounded-md shadow">
          🆘 <strong>{nearbySOS[0].name}</strong> activó SOS a {nearbySOS[0].distance} m de ti
        </div>
      )}

      <div className="w-full h-72 rounded-lg overflow-hidden mb-6 border border-gray-200 dark:border-gray-700">
        <MapContainer
          center={mapCenter as [number, number]}
          zoom={13}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {activeRiders.map((r) =>
            r.lastPos ? (
              <Marker
                key={r.id}
                position={r.lastPos}
                icon={r.sos ? sosIcon : userIcon}
              >
                <Popup>
                  <strong>{r.name}</strong><br />
                  {r.sos ? '🆘 SOS Activo' : '🟢 En ruta'}<br />
                  {r.lastPos[0].toFixed(5)}, {r.lastPos[1].toFixed(5)}
                </Popup>
              </Marker>
            ) : null
          )}
        </MapContainer>
      </div>

      {activeRiders.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">
          Nadie está en ruta ahora mismo — ¡sé el primero en salir!
        </p>
      ) : (
        <div className="space-y-4">
          {activeRiders.map((r) => (
            <div key={r.id} className="relative">
              <RiderCard rider={r} />
              {r.sos && (
                <div className="absolute top-0 right-0 px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-bl-lg">
                  🚨 SOS Activo
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Comunidad;




