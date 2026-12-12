/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0C',
        charcoal: '#141416',
        graphite: '#1C1C1F',
        amber: '#E89B2D',
        honey: '#F0C078',
        cream: '#F5EDE0',
        warm: '#C8BBA8',
        sakura: '#E8B4A0',
        dusk: '#9B6B9E',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(232,155,45,0.35), 0 10px 40px -12px rgba(232,155,45,0.45)',
      },
    },
  },
  plugins: [],
};
