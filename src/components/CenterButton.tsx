import React from 'react';
import { useMap } from 'react-leaflet';

const CenterButton: React.FC = () => {
  const map = useMap();

  const handleCenter = () => {
    const current = map.getCenter();
    const zoom = map.getZoom();
    map.setView(current, zoom);
  };

  return (
    <button
      onClick={handleCenter}
      className="absolute bottom-4 right-4 p-2 bg-white dark:bg-gray-700 text-sm rounded shadow"
    >
      📍 Centrar
    </button>
  );
};

export default CenterButton;
