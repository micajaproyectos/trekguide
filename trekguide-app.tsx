import React, { useState, useEffect } from 'react';
import { 
  Map, 
  Navigation, 
  Camera, 
  Users, 
  AlertTriangle, 
  Play, 
  Square, 
  MapPin, 
  Star,
  Mountain,
  Compass,
  Settings,
  Bell,
  Route,
  Eye,
  Timer,
  Activity,
  Shield,
  Phone,
  UserCheck,
  AlertCircle,
  Monitor
} from 'lucide-react';

const TrekGuide = () => {
  const [activeTab, setActiveTab] = useState('explore');
  const [isTracking, setIsTracking] = useState(false);
  const [currentPosition, setCurrentPosition] = useState({ lat: -33.4489, lng: -70.6693 }); // Santiago
  const [selectedTrail, setSelectedTrail] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [isOffRoute, setIsOffRoute] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [trackingData, setTrackingData] = useState({
    distance: 0,
    time: 0,
    elevation: 0
  });

  // Datos de senderos actualizados según especificaciones
  const trails = [
    {
      id: 1,
      name: "Piedra del Águila",
      difficulty: "Media",
      distance: "6.8 km",
      duration: "3.5 hrs",
      elevation: "450 m",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
      coordinates: [
        { lat: -33.4289, lng: -70.6344 },
        { lat: -33.4250, lng: -70.6320 },
        { lat: -33.4200, lng: -70.6280 }
      ],
      landmarks: [
        { name: "Mirador del Águila", lat: -33.4250, lng: -70.6320 },
        { name: "Formación Rocosa", lat: -33.4200, lng: -70.6280 }
      ]
    },
    {
      id: 2,
      name: "Laguna La Paz",
      difficulty: "Fácil",
      distance: "4.2 km",
      duration: "2 hrs",
      elevation: "180 m",
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&h=250&fit=crop",
      coordinates: [
        { lat: -32.9583, lng: -71.0833 },
        { lat: -32.9500, lng: -71.0750 },
        { lat: -32.9400, lng: -71.0650 }
      ],
      landmarks: [
        { name: "Orilla de la Laguna", lat: -32.9500, lng: -71.0750 },
        { name: "Área de Descanso", lat: -32.9400, lng: -71.0650 }
      ]
    },
    {
      id: 3,
      name: "Mirador Copa del Agua",
      difficulty: "Media",
      distance: "7.3 km",
      duration: "4 hrs",
      elevation: "620 m",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=250&fit=crop",
      coordinates: [
        { lat: -33.6500, lng: -70.3000 },
        { lat: -33.6400, lng: -70.2900 },
        { lat: -33.6300, lng: -70.2800 }
      ],
      landmarks: [
        { name: "Mirador Principal", lat: -33.6400, lng: -70.2900 },
        { name: "Copa del Agua", lat: -33.6300, lng: -70.2800 }
      ]
    },
    {
      id: 4,
      name: "Laguna Toro-Pinilla",
      difficulty: "Difícil",
      distance: "15.5 km",
      duration: "8 hrs",
      elevation: "1350 m",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1464822759844-d150baec0151?w=400&h=250&fit=crop",
      coordinates: [
        { lat: -33.7500, lng: -70.4000 },
        { lat: -33.7400, lng: -70.3900 },
        { lat: -33.7300, lng: -70.3800 }
      ],
      landmarks: [
        { name: "Laguna Toro", lat: -33.7400, lng: -70.3900 },
        { name: "Laguna Pinilla", lat: -33.7300, lng: -70.3800 }
      ]
    }
  ];

  // Usuarios activos simulados para el panel de administrador
  const activeUsers = [
    { id: 1, name: "María González", trail: "Piedra del Águila", progress: 45, avatar: "🏃‍♀️", status: "normal", lastSeen: "hace 2 min" },
    { id: 2, name: "Carlos Ruiz", trail: "Laguna Toro-Pinilla", progress: 78, avatar: "🚶‍♂️", status: "normal", lastSeen: "hace 1 min" },
    { id: 3, name: "Ana Torres", trail: "Mirador Copa del Agua", progress: 23, avatar: "👩‍🦰", status: "off-route", lastSeen: "hace 5 min" },
    { id: 4, name: "Diego Silva", trail: "Laguna La Paz", progress: 89, avatar: "🧑‍🦲", status: "normal", lastSeen: "hace 30 seg" },
    { id: 5, name: "Sofía Mendoza", trail: "Piedra del Águila", progress: 56, avatar: "👩‍🦱", status: "emergency", lastSeen: "hace 3 min" }
  ];

  // Simulación de GPS y tracking
  useEffect(() => {
    let interval;
    if (isTracking) {
      interval = setInterval(() => {
        setTrackingData(prev => ({
          distance: prev.distance + Math.random() * 0.1,
          time: prev.time + 1,
          elevation: prev.elevation + (Math.random() - 0.5) * 2
        }));

        // Simular cambio de posición y posible desvío
        if (selectedTrail) {
          const trail = trails.find(t => t.id === selectedTrail.id);
          if (trail) {
            // Verificar si está fuera de ruta (simulación)
            const randomFactor = Math.random();
            if (randomFactor > 0.95) {
              setIsOffRoute(true);
              setTimeout(() => setIsOffRoute(false), 8000);
            }
          }
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTracking, selectedTrail]);

  const startTracking = (trail) => {
    setSelectedTrail(trail);
    setIsTracking(true);
    setTrackingData({ distance: 0, time: 0, elevation: 0 });
    setEmergencyActive(false);
  };

  const stopTracking = () => {
    setIsTracking(false);
    setSelectedTrail(null);
    setTrackingData({ distance: 0, time: 0, elevation: 0 });
    setEmergencyActive(false);
  };

  const activateEmergency = () => {
    setEmergencyActive(true);
    // Simular envío de alerta a administradores
    setTimeout(() => {
      alert('🚨 Alerta de emergencia enviada a los administradores. Ayuda en camino.');
    }, 1000);
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hrs}:${mins.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Fácil': return 'text-green-600 bg-green-100';
      case 'Media': return 'text-yellow-600 bg-yellow-100';
      case 'Difícil': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal': return 'text-green-600 bg-green-100';
      case 'off-route': return 'text-yellow-600 bg-yellow-100';
      case 'emergency': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'normal': return 'En ruta';
      case 'off-route': return 'Desviado';
      case 'emergency': return 'Emergencia';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-green-500">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-xl">
                <Mountain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">TrekGuide</h1>
                <p className="text-sm text-gray-600">Tu compañero de aventuras</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsAdmin(!isAdmin)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isAdmin 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Monitor className="w-4 h-4 inline mr-2" />
                {isAdmin ? 'Admin Activo' : 'Modo Admin'}
              </button>
              <Bell className="w-6 h-6 text-gray-600 hover:text-green-500 cursor-pointer transition-colors" />
              <Settings className="w-6 h-6 text-gray-600 hover:text-green-500 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </header>

      {/* Alerta de emergencia activa */}
      {emergencyActive && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5" />
            <span className="font-semibold">🚨 EMERGENCIA ACTIVADA - Ayuda en camino</span>
          </div>
        </div>
      )}

      {/* Alerta de desvío */}
      {isOffRoute && (
        <div className="fixed top-32 left-1/2 transform -translate-x-1/2 z-50 bg-orange-500 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-semibold">¡Atención! Te has desviado 50m del sendero</span>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { id: 'explore', label: 'Explorar', icon: Map },
              { id: 'tracking', label: 'Seguimiento', icon: Navigation },
              { id: 'community', label: 'Comunidad', icon: Users },
              { id: 'gallery', label: 'Galería', icon: Camera },
              ...(isAdmin ? [{ id: 'admin', label: 'Panel Admin', icon: Monitor }] : [])
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                  activeTab === id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Explorar Senderos */}
        {activeTab === 'explore' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Descubre Senderos Increíbles</h2>
              <p className="text-gray-600">Encuentra tu próxima aventura en la naturaleza</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trails.map(trail => (
                <div key={trail.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <img 
                      src={trail.image} 
                      alt={trail.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(trail.difficulty)}`}>
                        {trail.difficulty}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-800">{trail.name}</h3>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-600">{trail.rating}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                      <div>
                        <Route className="w-5 h-5 text-green-500 mx-auto mb-1" />
                        <p className="text-xs text-gray-600">Distancia</p>
                        <p className="text-sm font-semibold">{trail.distance}</p>
                      </div>
                      <div>
                        <Timer className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                        <p className="text-xs text-gray-600">Duración</p>
                        <p className="text-sm font-semibold">{trail.duration}</p>
                      </div>
                      <div>
                        <Activity className="w-5 h-5 text-purple-500 mx-auto mb-1" />
                        <p className="text-xs text-gray-600">Elevación</p>
                        <p className="text-sm font-semibold">{trail.elevation}</p>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => startTracking(trail)}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center justify-center space-x-2"
                      >
                        <Play className="w-4 h-4" />
                        <span>Iniciar Ruta</span>
                      </button>
                      <button className="bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Seguimiento Activo */}
        {activeTab === 'tracking' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Seguimiento GPS</h2>
              <p className="text-gray-600">Monitorea tu progreso en tiempo real</p>
            </div>

            {isTracking && selectedTrail ? (
              <div className="space-y-6">
                {/* Trail Info Card */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{selectedTrail.name}</h3>
                      <p className="text-gray-600">Ruta en progreso</p>
                    </div>
                    <div className="bg-green-100 p-3 rounded-full">
                      <Navigation className="w-8 h-8 text-green-600" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div className="text-center p-4 bg-blue-50 rounded-xl">
                      <Route className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-blue-600">{trackingData.distance.toFixed(1)} km</p>
                      <p className="text-sm text-gray-600">Distancia Recorrida</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-xl">
                      <Timer className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-green-600">{formatTime(trackingData.time)}</p>
                      <p className="text-sm text-gray-600">Tiempo Transcurrido</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-xl">
                      <Activity className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-purple-600">{Math.round(trackingData.elevation)} m</p>
                      <p className="text-sm text-gray-600">Elevación Ganada</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <button
                      onClick={stopTracking}
                      className="bg-red-500 text-white py-3 px-6 rounded-xl font-semibold hover:bg-red-600 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Square className="w-5 h-5" />
                      <span>Finalizar Seguimiento</span>
                    </button>

                    <button
                      onClick={activateEmergency}
                      className={`font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center space-x-2 ${
                        emergencyActive 
                          ? 'bg-red-600 text-white animate-pulse' 
                          : 'bg-orange-500 text-white hover:bg-orange-600'
                      }`}
                    >
                      <Shield className="w-5 h-5" />
                      <span>{emergencyActive ? 'EMERGENCIA ACTIVA' : 'EMERGENCIA'}</span>
                    </button>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Mapa en Tiempo Real</h3>
                  <div className="bg-gradient-to-br from-green-100 to-blue-100 h-64 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <Compass className="w-16 h-16 text-green-600 mx-auto mb-4 animate-spin" />
                      <p className="text-lg font-semibold text-gray-700">Siguiendo tu ubicación...</p>
                      <p className="text-sm text-gray-600">GPS activo - Precisión: ±3m</p>
                    </div>
                  </div>
                </div>

                {/* Landmarks */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Puntos de Interés</h3>
                  <div className="space-y-3">
                    {selectedTrail.landmarks.map((landmark, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <MapPin className="w-5 h-5 text-red-500" />
                        <span className="font-medium text-gray-800">{landmark.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <Navigation className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">No hay seguimiento activo</h3>
                <p className="text-gray-600 mb-6">Selecciona un sendero en la sección "Explorar" para comenzar</p>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all"
                >
                  Explorar Senderos
                </button>
              </div>
            )}
          </div>
        )}

        {/* Comunidad */}
        {activeTab === 'community' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Comunidad Activa</h2>
              <p className="text-gray-600">Usuarios realizando senderos en tiempo real</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">Usuarios en Línea</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-600">{activeUsers.length} usuarios activos</span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {activeUsers.map(user => (
                  <div key={user.id} className={`border rounded-xl p-4 hover:shadow-md transition-shadow ${
                    user.status === 'emergency' ? 'border-red-300 bg-red-50' : 
                    user.status === 'off-route' ? 'border-yellow-300 bg-yellow-50' : 
                    'border-gray-200'
                  }`}>
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="text-2xl">{user.avatar}</div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-semibold text-gray-800">{user.name}</h4>
                          {user.status === 'emergency' && <AlertCircle className="w-4 h-4 text-red-500" />}
                          {user.status === 'off-route' && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
                        </div>
                        <p className="text-sm text-gray-600">{user.trail}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(user.status)}`}>
                            {getStatusText(user.status)}
                          </span>
                          <span className="text-xs text-gray-500">{user.lastSeen}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-600">{user.progress}%</p>
                        <p className="text-xs text-gray-500">completado</p>
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          user.status === 'emergency' ? 'bg-red-500' :
                          user.status === 'off-route' ? 'bg-yellow-500' :
                          'bg-gradient-to-r from-green-500 to-blue-500'
                        }`}
                        style={{ width: `${user.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Mapa de Usuarios</h3>
              <div className="bg-gradient-to-br from-blue-100 to-green-100 h-64 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Users className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-lg font-semibold text-gray-700">Vista Global de Usuarios</p>
                  <p className="text-sm text-gray-600">Visualiza dónde están todos en tiempo real</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Galería */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Galería de Rutas</h2>
              <p className="text-gray-600">Fotografías destacadas de la comunidad</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trails.map((trail, index) => (
                <div key={trail.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <img 
                    src={trail.image}
                    alt={trail.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 mb-2">{trail.name}</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-600">{trail.rating}</span>
                      </div>
                      <Camera className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Panel de Administrador */}
        {activeTab === 'admin' && isAdmin && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Panel de Administración</h2>
              <p className="text-gray-600">Monitoreo y control de usuarios activos</p>
            </div>

            {/* Estadísticas Generales */}
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{activeUsers.length}</p>
                <p className="text-sm text-gray-600">Usuarios Activos</p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <UserCheck className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{activeUsers.filter(u => u.status === 'normal').length}</p>
                <p className="text-sm text-gray-600">En Ruta Normal</p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <AlertTriangle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">{activeUsers.filter(u => u.status === 'off-route').length}</p>
                <p className="text-sm text-gray-600">Desviados</p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-red-600">{activeUsers.filter(u => u.status === 'emergency').length}</p>
                <p className="text-sm text-gray-600">Emergencias</p>
              </div>
            </div>

            {/* Lista Detallada de Usuarios */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Monitoreo Detallado</h3>
              <div className="space-y-4">
                {activeUsers.map(user => (
                  <div key={user.id} className={`border-l-4 p-4 rounded-lg ${
                    user.status === 'emergency' ? 'border-red-500 bg-red-50' :
                    user.status === 'off-route' ? 'border-yellow-500 bg-yellow-50' :
                    'border-green-500 bg-green-50'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-xl">{user.avatar}</div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-bold text-gray-800">{user.name}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(user.status)}`}>
                              {getStatusText(user.status)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{user.trail}</p>
                          <p className="text-xs text-gray-500">{user.lastSeen}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-lg font-bold text-gray-800">{user.progress}%</p>
                          <p className="text-xs text-gray-500">Progreso</p>
                        </div>
                        {user.status === 'emergency' && (
                          <button className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition-colors flex items-center space-x-1">
                            <Phone className="w-4 h-4" />
                            <span>Contactar</span>
                          </button>
                        )}
                        {user.status === 'off-route' && (
                          <button className="bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-yellow-600 transition-colors flex items-center space-x-1">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Guiar</span>
                          </button>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            user.status === 'emergency' ? 'bg-red-500' :
                            user.status === 'off-route' ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}
                          style={{ width: `${user.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mapa de Control Central */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Centro de Control</h3>
              <div className="bg-gradient-to-br from-slate-100 to-gray-100 h-80 rounded-xl flex items-center justify-center relative">
                <div className="text-center">
                  <Monitor className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-lg font-semibold text-gray-700">Sistema de Monitoreo Central</p>
                  <p className="text-sm text-gray-600">Vista en tiempo real de todos los usuarios</p>
                </div>
                
                {/* Indicadores de estado en el mapa */}
                <div className="absolute top-4 left-4 space-y-2">
                  <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-lg shadow">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-xs font-medium">Normal</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-lg shadow">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-xs font-medium">Desviado</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-lg shadow">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium">Emergencia</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Alertas y Notificaciones */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Centro de Alertas</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="font-medium text-red-800">Emergencia - Sofía Mendoza</p>
                      <p className="text-sm text-red-600">Sendero: Piedra del Águila - hace 3 min</p>
                    </div>
                  </div>
                  <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600 transition-colors">
                    Responder
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="font-medium text-yellow-800">Desvío - Ana Torres</p>
                      <p className="text-sm text-yellow-600">Sendero: Mirador Copa del Agua - hace 5 min</p>
                    </div>
                  </div>
                  <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-yellow-600 transition-colors">
                    Guiar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default TrekGuide;