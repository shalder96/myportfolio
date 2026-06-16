/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        merienda: ['Merienda', 'cursive'],
        grotesk: ["Space Grotesk", "sans-serif"],

      },
      keyframes: {
        'border-spin': {
          '100%': {
            transform: 'rotate(-360deg)',
          },
        },
        'gradient-x': {
          '0%, 100%': {
            'background-position': '0%',
          },
          '50%': {
            'background-position': '100% 50%',
          },
          
        },
      },
      animation: {
        'border-spin': 'border-spin 7s linear infinite',
        'gradient-x': 'gradient-x 5s ease infinite',
        'spin-slow': 'spin 5s linear infinite',
      },
      backgroundSize: {
        '200%': '200% 200%',
      },
      colors: {
        sourav: {
          light: '#3b82f6',
          DEFAULT: '#172554',
          DARK: '#0F172A',
          tint1: '#1e2e6b',
          tint2: '#243781',
          dark1: '#131d45',
          dark2: '#0f1838',
        },
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: true,
  },
}