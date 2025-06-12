import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Seguimiento from './components/Seguimiento';
import Comunidad from './pages/Comunidad';
import Galeria from './components/Galeria';
import NombreUsuario from './pages/NombreUsuario';
import AdminPanel from './pages/AdminPanel'; // ✅ Import agregado
import { TrailProvider } from './context/TrailContext';
import { UserProvider, useUser } from './context/UserContext';

interface RutaProtegidaProps {
  children: React.ReactNode;
}

const RutaProtegida: React.FC<RutaProtegidaProps> = ({ children }) => {
  const { name } = useUser();
  if (!name) return <Navigate to="/nombre" replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <UserProvider>
      <TrailProvider>
        <div className={`min-h-screen transition-colors duration-300 ${
          darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-green-50 to-blue-50'
        }`}>
          <Router>
            <Navbar
              darkMode={darkMode}
              toggleDarkMode={() => setDarkMode(!darkMode)}
              isAdmin={isAdmin}
              toggleAdminMode={() => setIsAdmin(!isAdmin)}
            />
            <Routes>
              <Route path="/nombre" element={<NombreUsuario />} />
              <Route
                path="/"
                element={
                  <RutaProtegida>
                    <Home />
                  </RutaProtegida>
                }
              />
              <Route
                path="/seguimiento"
                element={
                  <RutaProtegida>
                    <Seguimiento />
                  </RutaProtegida>
                }
              />
              <Route
                path="/comunidad"
                element={
                  <RutaProtegida>
                    <Comunidad />
                  </RutaProtegida>
                }
              />
              <Route
                path="/galeria"
                element={
                  <RutaProtegida>
                    <Galeria />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin" // ✅ Nueva ruta agregada
                element={
                  <RutaProtegida>
                    <AdminPanel />
                  </RutaProtegida>
                }
              />
            </Routes>
          </Router>
        </div>
      </TrailProvider>
    </UserProvider>
  );
};

export default App;

