import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0a',
          900: '#0a0a0a',
          800: '#141414',
        },
        leather: {
          DEFAULT: '#2b1810',
          800: '#2b1810',
          700: '#3a2218',
          600: '#4b2c1f',
        },
        brass: {
          DEFAULT: '#c89b3c',
          300: '#e4c477',
          400: '#d8b25c',
          500: '#c89b3c',
          600: '#a37b27',
        },
        cantina: {
          DEFAULT: '#7a1c1c',
          500: '#9a2424',
          600: '#7a1c1c',
          700: '#5e1414',
        },
        ember: {
          DEFAULT: '#b85c1f',
          400: '#d97525',
          500: '#b85c1f',
          600: '#92451a',
        },
        bone: {
          DEFAULT: '#f4f1ea',
          50: '#fbfaf6',
          100: '#f4f1ea',
          200: '#e6e0d2',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        display: '0.02em',
        eyebrow: '0.4em',
      },
      backgroundImage: {
        'norteno-gradient': 'linear-gradient(180deg, #0a0a0a 0%, #1a0e08 55%, #2b1810 100%)',
        grain:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.95  0 0 0 0 0.9  0 0 0 0 0.78  0 0 0 0.18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
    },
  },
  plugins: [],
};

export default config;
