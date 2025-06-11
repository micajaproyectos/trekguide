import React from 'react';
import TrailCard, { Trail } from './TrailCard';

const trails: Trail[] = [
  {
    id: 1,
    nombre: 'Mirador Torre de Agua',
    distancia: '2.4 km',
    dificultad: 'fácil',
    imagen: 'https://lh3.googleusercontent.com/gps-cs-s/AC9h4npE7lzh8Q8127YjmisKBrTsZ2a-0k4RZG3lCBugmoOjHas6hIyqujlxyj3Be0krUB1MyVIEyIozSlykl7Yh78K6OONZ8_OEqCtkWnYYwxYm24OJNEKUOlWPgICtMcLw60MCqr9DoQ=w600-h400',
  },
  {
    id: 2,
    nombre: 'Sendero Ejemplo 2',
    distancia: '5 km',
    dificultad: 'media',
    imagen: 'https://picsum.photos/seed/sendero2/600/400', // ✅ reemplazo
  },
  {
    id: 3,
    nombre: 'Sendero Ejemplo 3',
    distancia: '8 km',
    dificultad: 'alta',
    imagen: 'https://picsum.photos/seed/sendero3/600/400', // ✅ reemplazo
  },
];

const Home: React.FC = () => (
  <main className="pt-24 px-4">
    <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
      Explorar Senderos 🗺
    </h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {trails.map(trail => (
        <TrailCard key={trail.id} trail={trail} />
      ))}
    </div>
  </main>
);

export default Home;

