/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          bg: '#07110D',
          surface: '#0B1712',
          card: '#101F18',
          cardHover: '#162820',
          border: '#1B2E24',
          borderBright: '#264234',
          primary: '#8BDBA5',
          secondary: '#3DA66B',
          accent: '#C7F36B',
          text: '#F1F5F2',
          muted: '#91A39A',
          subtle: '#5A6F64',
          alert: '#FF6464',
          warning: '#E5A93C',
          cyan: '#5EEAD4'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        'glow-green': '0 0 25px -5px rgba(139, 219, 165, 0.25)',
        'glow-accent': '0 0 25px -5px rgba(199, 243, 107, 0.3)',
        'glow-alert': '0 0 25px -5px rgba(255, 100, 100, 0.35)',
        'panel': '0 20px 40px -15px rgba(0, 0, 0, 0.6), 0 0 1px 1px rgba(139, 219, 165, 0.1)',
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(rgba(139, 219, 165, 0.08) 1px, transparent 1px)",
        'radar-conic': 'conic-gradient(from 0deg, rgba(139, 219, 165, 0.4) 0deg, transparent 60deg, transparent 360deg)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'scanline': 'scanline 6s linear infinite',
      },
      keyframes: {
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      }
    },
  },
  plugins: [],
}
