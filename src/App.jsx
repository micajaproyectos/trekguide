import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './components/Home';
import Seguimiento from './components/Seguimiento';
import Galeria from './components/Galeria';
import Comunidad from './pages/Comunidad';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-green-50 to-blue-50'
      }`}
    >
      {/* APERTURA DEL Router */}
      <Router>
        <Navbar
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode(!darkMode)}
          isAdmin={isAdmin}
          toggleAdminMode={() => setIsAdmin(!isAdmin)}
        />

        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/seguimiento" element={<Seguimiento />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/comunidad" element={<Comunidad />} />
          </Routes>
        </main>
      </Router> {/* ← CIERRE del Router, imprescindible */}
    </div>
  );
}

export default App;

