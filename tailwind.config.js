/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['system-ui', 'ui-sans-serif', 'Inter', 'sans-serif'],
      },
      colors: {
        background: {
          dark: '#050816',
          light: '#f5f7ff',
        },
        accent: {
          blue: '#38bdf8',
          purple: '#a855f7',
          neon: '#4adeff',
        },
        glass: 'rgba(15,23,42,0.8)',
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(56, 189, 248, 0.6)',
        'neon-purple': '0 0 20px rgba(168, 85, 247, 0.6)',
      },
      backgroundImage: {
        'gradient-neon':
          'linear-gradient(135deg, rgba(56,189,248,0.25), rgba(168,85,247,0.25))',
        'gradient-radial':
          'radial-gradient(circle at top, rgba(56,189,248,0.18), transparent 60%), radial-gradient(circle at bottom, rgba(168,85,247,0.22), transparent 60%)',
      },
    },
  },
  plugins: [],
}


