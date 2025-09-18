/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'negro': '#404040',
        'verde-oscuro': '#34543A',
        'verde-medio': '#5A6D64',
        'azul-gris': '#899FBD',
        'verde-claro': '#CAD7CD',
        'gris-claro': '#F5F5F5',
        'blanco': '#FFFFFF',
      },
      fontFamily: {
        'roboto-light': ['Roboto', 'sans-serif'],
        'roboto-bold': ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}