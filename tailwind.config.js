/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#050807',
        emerald: { deep: '#06281e', mid: '#0d4a37', soft: '#1f6b52' },
        gold: { DEFAULT: '#d4af37', soft: '#e8cf7a' },
        ivory: '#f2ecd9'
      },
      fontFamily: { arabic: ['Amiri', 'serif'], ui: ['Tajawal', 'system-ui', 'sans-serif'] }
    }
  },
  plugins: []
};
