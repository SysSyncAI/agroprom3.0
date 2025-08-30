/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f5f1ec',
        forest: '#0d3f18',
        gold: '#ba8e27',
        'forest-light': '#1a5a2e',
        'forest-dark': '#072611',
        'gold-light': '#d4a943',
        'gold-dark': '#9a7020',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};