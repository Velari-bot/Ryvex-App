/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7ff',
          100: '#bae7ff',
          200: '#91d5ff',
          300: '#69c0ff',
          400: '#40a9ff',
          500: '#1890ff',
          600: '#096dd9',
          700: '#0050b3',
          800: '#003a8c',
          900: '#002766',
        },
        'ryvex-blue': '#3d9dff',
        'ryvex-blue-hover': '#5db0ff',
        'ryvex-blue-dark': '#0f2a7a',
        accent: '#00FFAA',
        'accent-hover': '#00dd88',
        dark: {
          bg: '#141414',
          card: '#1c1c1c',
          'card-hover': '#252525',
          border: 'rgba(255, 255, 255, 0.1)',
          text: '#ffffff',
          'text-secondary': '#a0a0a0'
        },
        'blue-glow': 'rgba(60, 140, 255, 0.5)',
        'blue-glow-light': 'rgba(60, 140, 255, 0.3)'
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
        'slide-in': 'slide-in 0.3s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
      },
      keyframes: {
        'pulse-glow': {
          '0%': { boxShadow: '0 0 5px #00FFAA' },
          '100%': { boxShadow: '0 0 20px #00FFAA, 0 0 30px #00FFAA' }
        },
        'slide-in': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        }
      },
      cursor: {
        'wait': 'wait',
        'text': 'text',
        'not-allowed': 'not-allowed',
        'pointer': 'pointer'
      }
    },
  },
  plugins: [],
}
