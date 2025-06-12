import React from 'react';

const Galeria: React.FC = () => {
  return (
    <main className="pt-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          📸 Galería de Senderos
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
          Aquí se mostrarán las fotos y registros del recorrido.
        </p>
        
        {/* Placeholder para futuro contenido */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="w-full h-48 bg-gray-200 dark:bg-gray-600 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-gray-500 dark:text-gray-400">Foto próximamente</span>
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-white">Sendero Ejemplo</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
              Descripción del recorrido realizado.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="w-full h-48 bg-gray-200 dark:bg-gray-600 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-gray-500 dark:text-gray-400">Foto próximamente</span>
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-white">Otro Sendero</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
              Más aventuras por documentar.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Galeria;
