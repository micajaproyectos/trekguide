import React from 'react';
import { MapPin } from 'lucide-react';
import { useTrail } from '../context/TrailContext';
import { useNavigate } from 'react-router-dom';
import { v4 as uuid } from 'uuid';

export interface Trail {
  id: number;
  nombre: string;
  distancia: string;
  dificultad: 'fácil' | 'media' | 'alta';
  imagen: string;
}

interface TrailCardProps {
  trail: Trail;
  userName?: string; // Opcional, por defecto "Allan"
}

const dificultadColor = {
  fácil: 'bg-green-500',
  media: 'bg-yellow-500',
  alta: 'bg-red-500',
};

const TrailCard: React.FC<TrailCardProps> = ({ trail, userName = 'Allan' }) => {
  const { addRider, updateRider } = useTrail();
  const navigate = useNavigate();

  const handleStart = () => {
    // ID estable por sesión: evita riders duplicados
    let id = sessionStorage.getItem('riderId');
    if (!id) {
      id = uuid();
      sessionStorage.setItem('riderId', id);
    }

    const riderData = {
      id,
      name: userName,
      trail: trail.nombre,
      startedAt: new Date().toISOString(),
      lastPos: undefined as [number, number] | undefined
    };

    // Si no existe, lo añade; si ya existe mismo ID, actualiza en lugar de duplicar
    // Detectamos si ya está en activeRiders (según id) con addRider, luego siempre hacemos update
    addRider(riderData);
    navigate('/seguimiento');
  };

  return (
    <div className="rounded-2xl shadow-md overflow-hidden bg-white dark:bg-gray-800">
      <div className="relative">
        <img
          src={trail.imagen}
          alt={trail.nombre}
          className="w-full h-48 object-cover"
        />
        <span
          className={`absolute top-2 right-2 text-xs text-white px-2 py-1 rounded ${dificultadColor[trail.dificultad]}`}
        >
          {trail.dificultad}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          {trail.nombre}
        </h3>
        <div className="mt-2 flex items-center text-sm text-gray-600 dark:text-gray-300 space-x-2">
          <MapPin size={16} />
          <span>{trail.distancia}</span>
        </div>
        <button
          onClick={handleStart}
          className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg"
        >
          Iniciar ruta
        </button>
      </div>
    </div>
  );
};

export default TrailCard;
