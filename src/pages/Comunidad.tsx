import { useTrail } from '../context/TrailContext';
import RiderCard from '../components/RiderCard';

const Comunidad: React.FC = () => {
  const { activeRiders } = useTrail();

  return (
    <main className="pt-24 max-w-3xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2">
        <span role="img" aria-label="handshake">🤝</span> Comunidad activa
      </h2>

      {activeRiders.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">
          Nadie está en ruta ahora mismo — ¡sé el primero en salir!
        </p>
      ) : (
        <div className="space-y-4">
          {activeRiders.map((r) => (
            <div key={r.id} className="relative">
              <RiderCard rider={r} />
              {r.sos && (
                <div className="absolute top-0 right-0 px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-bl-lg">
                  🚨 SOS Activo
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Comunidad;



