import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useTrail } from '../context/TrailContext';

const AdminMap = () => {
  const { activeRiders } = useTrail();

  const defaultCenter: [number, number] =
    activeRiders.length > 0 && activeRiders[0].lastPos
      ? activeRiders[0].lastPos
      : [-33.45, -70.66]; // Santiago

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

  return (
    <MapContainer
      center={defaultCenter}
      zoom={13}
      scrollWheelZoom
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {activeRiders.map((rider) =>
        rider.lastPos ? (
          <Marker
            key={rider.id}
            position={rider.lastPos}
            icon={rider.sos ? sosIcon : userIcon}
          >
            <Popup>
              <strong>{rider.name}</strong>
              <br />
              {rider.sos ? '🆘 SOS Activo' : '🟢 En ruta'}
              <br />
              {rider.lastPos[0].toFixed(5)}, {rider.lastPos[1].toFixed(5)}
            </Popup>
          </Marker>
        ) : null
      )}
    </MapContainer>
  );
};

export default AdminMap;
