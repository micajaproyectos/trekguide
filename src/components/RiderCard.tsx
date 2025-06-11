// src/components/RiderCard.tsx
import { MapPin } from 'lucide-react';      // ← icono 100 % disponible

export interface Rider {
  id: string;
  name: string;
  trail: string;
  startedAt: string; // ISO
}

const RiderCard: React.FC<{ rider: Rider }> = ({ rider }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 flex items-center gap-3">
      <MapPin className="w-6 h-6 text-green-600 shrink-0" />   {/* ← usa MapPin */}
      <div className="flex-1">
        <p className="font-medium text-gray-800 dark:text-gray-100">
          {rider.name}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          • {rider.trail} &nbsp;•&nbsp;
          {new Date(rider.startedAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>
    </div>
  );
};

export default RiderCard;

