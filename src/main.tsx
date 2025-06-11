import React from 'react';
import ReactDOM from 'react-dom/client';

import TrekGuide from './App';
import { TrailProvider } from './context/TrailContext';   // ← nuevo import

import './index.css';            // Tailwind
import 'leaflet/dist/leaflet.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <TrailProvider>          {/* ← envolvemos toda la app */}
        <TrekGuide />
      </TrailProvider>
    </React.StrictMode>
  );
} else {
  console.error("No se encontró el elemento 'root'.");
}

=======
import React from 'react';
import ReactDOM from 'react-dom/client';

import TrekGuide from './App';
import { TrailProvider } from './context/TrailContext';   // ← nuevo import

import './index.css';            // Tailwind
import 'leaflet/dist/leaflet.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <TrailProvider>          {/* ← envolvemos toda la app */}
        <TrekGuide />
      </TrailProvider>
    </React.StrictMode>
  );
} else {
  console.error("No se encontró el elemento 'root'.");
}

>>>>>>> f615f4ffea4c4904d797cd63444fe42cb137da02
