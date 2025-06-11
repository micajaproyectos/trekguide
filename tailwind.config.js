/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#16a34a', // verde personalizado para TrekGuide
        secondary: '#0ea5e9', // celeste suave
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  darkMode: 'class', // Permite modo oscuro con la clase 'dark'
  plugins: [
    require('@tailwindcss/forms'), // útil si usarás formularios luego
  ],
};
