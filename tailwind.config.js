/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#0F172A',
          card: '#1E293B',
          cardSoft: '#273449',
          primary: '#3B82F6',
          success: '#22C55E',
          error: '#EF4444',
          warning: '#F59E0B',
        },
      },
      boxShadow: {
        glow: '0 18px 50px rgba(59, 130, 246, 0.16)',
      },
    },
  },
  plugins: [],
};
