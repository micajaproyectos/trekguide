import React, { useContext, useState, useEffect } from 'react';
import { useTrail } from '../context/TrailContext';
import { Card, CardContent } from '../components/Card';
import AdminMap from '../components/AdminMap';

const AdminPanel = () => {
  const { activeRiders, toggleSOS, agregarRiderFicticio } = useTrail();
  const sosActivo = activeRiders.find(r => r.sos);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [sosStartTime, setSosStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState('00:00');
  const [showDemoControls, setShowDemoControls] = useState(false);
  const [mockMetrics, setMockMetrics] = useState({
    totalUsers: 1247,
    premiumUsers: 156,
    monthlyRevenue: 15680,
    emergenciesResolved: 23,
    avgResponseTime: 4.2,
    systemUptime: 99.8
  });

  // Actualizar hora cada segundo
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Manejar inicio/fin de SOS y cronómetro
  useEffect(() => {
    if (sosActivo && !sosStartTime) {
      setSosStartTime(Date.now());
    } else if (!sosActivo && sosStartTime) {
      setSosStartTime(null);
      setElapsedTime('00:00');
    }
  }, [sosActivo, sosStartTime]);

  // Actualizar tiempo transcurrido de SOS
  useEffect(() => {
    if (sosStartTime) {
      const timer = setInterval(() => {
        const diff = Math.floor((Date.now() - sosStartTime) / 1000);
        const min = Math.floor(diff / 60).toString().padStart(2, '0');
        const sec = (diff % 60).toString().padStart(2, '0');
        setElapsedTime(`${min}:${sec}`);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [sosStartTime]);

  // Simular métricas en tiempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setMockMetrics(prev => ({
        ...prev,
        totalUsers: prev.totalUsers + Math.floor(Math.random() * 3),
        premiumUsers: prev.premiumUsers + (Math.random() > 0.9 ? 1 : 0),
        monthlyRevenue: prev.monthlyRevenue + Math.floor(Math.random() * 100)
      }));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // Funciones para demo
  const simularRiderActivo = () => {
    const nombres = ['Carlos Mendoza', 'Ana Silva', 'Pedro García', 'María López', 'Diego Torres'];
    const nombre = nombres[Math.floor(Math.random() * nombres.length)];
    const lat = -33.4489 + (Math.random() - 0.5) * 0.1;
    const lng = -70.6693 + (Math.random() - 0.5) * 0.1;
    
    if (agregarRiderFicticio) {
      agregarRiderFicticio({ name: nombre, lat, lng });
    }
  };

  const simularSOS = () => {
    if (toggleSOS) {
      toggleSOS();
    }
  };

  const resetearMetricas = () => {
    setMockMetrics({
      totalUsers: 1000 + Math.floor(Math.random() * 500),
      premiumUsers: 100 + Math.floor(Math.random() * 100),
      monthlyRevenue: 10000 + Math.floor(Math.random() * 10000),
      emergenciesResolved: Math.floor(Math.random() * 50),
      avgResponseTime: 3 + Math.random() * 3,
      systemUptime: 99 + Math.random()
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusIcon = (hasEmergency: boolean) => {
    return hasEmergency ? (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 animate-pulse">
        🚨 ACTIVA
      </span>
    ) : (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
        ✅ NORMAL
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header Profesional */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                🏔️ TrekGuide Control Center
              </h1>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600 dark:text-gray-300">Sistema Operativo</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-mono text-gray-900 dark:text-white">
                {currentTime.toLocaleTimeString()}
              </div>
              <div className="text-xs text-gray-500">
                {currentTime.toLocaleDateString('es-CL', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
            
            {/* Controles de Demo */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowDemoControls(!showDemoControls)}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full hover:bg-blue-200 transition-colors"
              >
                🎮 Demo Controls
              </button>
              
              {showDemoControls && (
                <div className="flex space-x-2">
                  <button
                    onClick={simularRiderActivo}
                    className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded hover:bg-green-200 transition-colors"
                    title="Agregar rider ficticio"
                  >
                    👤+
                  </button>
                  <button
                    onClick={simularSOS}
                    className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded hover:bg-red-200 transition-colors"
                    title="Simular/Toggle SOS"
                  >
                    🆘
                  </button>
                  <button
                    onClick={resetearMetricas}
                    className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded hover:bg-yellow-200 transition-colors"
                    title="Resetear métricas"
                  >
                    🔄
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Métricas de Negocio - Para Inversionistas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Usuarios Totales</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {mockMetrics.totalUsers.toLocaleString()}
                  </p>
                  <p className="text-xs text-green-600">+23% este mes</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <span className="text-2xl">👥</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Premium</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {mockMetrics.premiumUsers}
                  </p>
                  <p className="text-xs text-green-600">12.5% conversión</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-full">
                  <span className="text-2xl">💎</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Ingresos Mensuales</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatCurrency(mockMetrics.monthlyRevenue)}
                  </p>
                  <p className="text-xs text-green-600">+31% vs anterior</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <span className="text-2xl">💰</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Riders Activos</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {activeRiders.length}
                  </p>
                  <p className="text-xs text-blue-600">En tiempo real</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <span className="text-2xl">🏃‍♂️</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Panel Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Riders Activos - Mejorado */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">👣 Riders en Vivo</h2>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium">
                  {activeRiders.length} activos
                </span>
              </div>
              
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {activeRiders.length > 0 ? (
                  activeRiders.map((rider, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {rider.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{rider.name}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            📍 {rider.lastPos?.[0]?.toFixed(4)}, {rider.lastPos?.[1]?.toFixed(4)}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs text-gray-500 mt-1">En línea</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">🚶‍♂️</div>
                    <p className="text-gray-500 dark:text-gray-400">No hay riders activos</p>
                    <p className="text-xs text-gray-400">Los riders aparecerán aquí cuando inicien un recorrido</p>
                  </div>
                )}
              </div>
              
              {activeRiders.length > 0 && (
                <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-600">
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Última actualización: {currentTime.toLocaleTimeString()}</span>
                    <span>GPS: ✅ Activo</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Emergencias - Mejorado */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">🚨 Centro de Emergencias</h2>
                {getStatusIcon(!!sosActivo)}
              </div>
              
              {sosActivo ? (
                <div className="space-y-4">
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-red-800 dark:text-red-300">🆘 EMERGENCIA ACTIVA</h3>
                      <span className="px-2 py-1 bg-red-600 text-white text-xs rounded-full animate-pulse">
                        URGENTE
                      </span>
                    </div>
                    <div className="space-y-2">
  <p className="text-sm">
    <strong className="text-red-800 dark:text-red-300">Ubicación:</strong>
    {sosActivo.lastPos
      ? ` ${sosActivo.lastPos[0].toFixed(5)}, ${sosActivo.lastPos[1].toFixed(5)}`
      : ' No disponible'}
  </p>
  <p className="text-sm">
    <strong className="text-red-800 dark:text-red-300">Tiempo transcurrido:</strong> 
    <span className="ml-1 font-mono text-lg">{elapsedTime}</span>
  </p>
</div>
                    <div className="mt-4 flex space-x-2">
                      <button className="flex-1 bg-red-600 text-white py-2 px-3 rounded-md text-sm font-medium hover:bg-red-700 transition-colors">
                        📞 Contactar Rider
                      </button>
                      <button className="flex-1 bg-orange-600 text-white py-2 px-3 rounded-md text-sm font-medium hover:bg-orange-700 transition-colors">
                        🚑 Enviar Rescate
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">✅</div>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">Sistema Seguro</p>
                  <p className="text-xs text-gray-400 mt-1">No hay emergencias activas</p>
                  
                  <div className="mt-6 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Emergencias resueltas hoy:</span>
                      <span className="font-medium text-green-600">{mockMetrics.emergenciesResolved}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Tiempo promedio respuesta:</span>
                      <span className="font-medium text-blue-600">{mockMetrics.avgResponseTime} min</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Uptime del sistema:</span>
                      <span className="font-medium text-green-600">{mockMetrics.systemUptime}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Mapa - Mejorado */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">🗺️ Mapa en Tiempo Real</h2>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">GPS Activo</span>
                </div>
              </div>
              
              <div className="w-full h-64 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600">
                <AdminMap />
              </div>
              
              <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-600">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xs text-gray-500">Riders</p>
                    <p className="font-bold text-blue-600">{activeRiders.length}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">SOS</p>
                    <p className="font-bold text-red-600">{sosActivo ? 1 : 0}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Cobertura</p>
                    <p className="font-bold text-green-600">100%</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Panel de Métricas Adicionales */}
        <div className="mt-8">
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📊 Métricas de Rendimiento</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">98.7%</div>
                  <div className="text-xs text-gray-500">Satisfacción Usuario</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">4.8★</div>
                  <div className="text-xs text-gray-500">Rating Promedio</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">2,847</div>
                  <div className="text-xs text-gray-500">Rutas Completadas</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">156K</div>
                  <div className="text-xs text-gray-500">KMs Recorridos</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

