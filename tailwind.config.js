/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#1A1D1A',
        surface: '#2C332B',
        primary: '#4CAF50',
        secondary: '#FFC107',
        text: '#E8F5E9',
      },
    },
  },
  plugins: [],
};
