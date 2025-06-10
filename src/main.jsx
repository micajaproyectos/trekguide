import React from 'react';
import ReactDOM from 'react-dom/client';
import TrekGuide from './App';

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <TrekGuide />
    </React.StrictMode>
  );
} else {
  console.error("No se encontró el elemento 'root'.");
}
