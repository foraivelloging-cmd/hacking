
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hacker: {
          green: "#00ff41",
          dark: "#0d0208",
          red: "#ef4444",
          cyan: "#22d3ee"
        }
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'flicker': 'flicker 0.15s infinite',
        'scanline': 'scanline 6s linear infinite',
        'scanline-fast': 'scanline-fast 1.5s linear infinite',
      },
      keyframes: {
        flicker: {
          '0%': { opacity: '0.97' },
          '50%': { opacity: '1' },
          '100%': { opacity: '0.98' },
        },
        scanline: {
          '0%': { bottom: '100%' },
          '100%': { bottom: '-100px' },
        },
        'scanline-fast': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        }
      }
    },
  },
  plugins: [],
}
