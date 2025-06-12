import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const NombreUsuario: React.FC = () => {
  const [input, setInput] = useState('');
  const { setName } = useUser();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setName(input.trim());
      navigate('/');
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-4 max-w-sm w-full"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white">Bienvenido</h1>
        <p className="text-gray-600 dark:text-gray-300 text-sm text-center">
          Ingresa tu nombre para comenzar a usar TrekGuide
        </p>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          placeholder="Tu nombre"
        />
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition"
        >
          Ingresar
        </button>
      </form>
    </main>
  );
};

export default NombreUsuario;
