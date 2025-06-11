import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  isAdmin: boolean;
  toggleAdminMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode, isAdmin, toggleAdminMode }) => {
  const location = useLocation();

  const navLinkClass = (path: string) =>
    `text-sm md:text-base font-medium ${
      location.pathname === path
        ? 'text-green-700 underline dark:text-green-400'
        : 'text-blue-600 hover:underline dark:text-blue-300'
    }`;

  return (
    <header className="fixed top-0 w-full bg-white dark:bg-gray-800 shadow z-50">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center">
        <h1 className="text-xl font-bold text-green-700 dark:text-white">🏔 TrekGuide</h1>

        <div className="flex flex-wrap gap-4">
          <Link to="/" className={navLinkClass('/')}>Explorar</Link>
          <Link to="/seguimiento" className={navLinkClass('/seguimiento')}>Seguimiento</Link>
          <Link to="/comunidad" className={navLinkClass('/comunidad')}>Comunidad</Link>
          <Link to="/galeria" className={navLinkClass('/galeria')}>Galería</Link>
        </div>

        <div className="flex gap-2 mt-2 md:mt-0">
          <button
            onClick={toggleAdminMode}
            className="text-sm px-2 py-1 bg-green-200 dark:bg-green-700 rounded"
          >
            {isAdmin ? 'Modo Usuario' : 'Modo Admin'}
          </button>
          <button
            onClick={toggleDarkMode}
            className="text-sm px-2 py-1 bg-gray-200 dark:bg-gray-600 rounded"
          >
            {darkMode ? '☀️ Claro' : '🌙 Oscuro'}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
