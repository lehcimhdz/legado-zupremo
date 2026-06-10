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
          700: '#1d1d1d',
        },
        leather: {
          DEFAULT: '#2b1810',
          900: '#1d100a',
          800: '#2b1810',
          700: '#3a2218',
          600: '#4b2c1f',
        },
        brass: {
          DEFAULT: '#c89b3c',
          200: '#efd99a',
          300: '#e4c477',
          400: '#d8b25c',
          500: '#c89b3c',
          600: '#a37b27',
          700: '#7a5a18',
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
      boxShadow: {
        'brass-glow': '0 0 0 1px rgba(228,196,119,0.4), 0 14px 50px -10px rgba(200,155,60,0.45)',
        'brass-rim': 'inset 0 0 0 1px rgba(228,196,119,0.35)',
        cantina: '0 30px 80px -30px rgba(122,28,28,0.6)',
        deep: '0 35px 90px -25px rgba(0,0,0,0.85)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rev': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        shine: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '60%, 100%': { transform: 'translateX(220%) skewX(-20deg)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'pulse-brass': {
          '0%, 100%': {
            boxShadow: '0 0 0 0 rgba(228,196,119,0.45)',
          },
          '70%': {
            boxShadow: '0 0 0 14px rgba(228,196,119,0)',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'marquee-slow': 'marquee 60s linear infinite',
        'marquee-rev': 'marquee-rev 36s linear infinite',
        shine: 'shine 2.4s ease-in-out infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
        'spin-reverse': 'spin-reverse 30s linear infinite',
        'pulse-brass': 'pulse-brass 2.4s cubic-bezier(0.4,0,0.6,1) infinite',
        float: 'float 4s ease-in-out infinite',
      },
      backgroundImage: {
        'norteno-gradient': 'linear-gradient(180deg, #0a0a0a 0%, #1a0e08 55%, #2b1810 100%)',
        'cantina-glow':
          'radial-gradient(ellipse 50% 35% at 50% 38%, rgba(228,196,119,0.22), transparent 70%), radial-gradient(ellipse at bottom, rgba(122,28,28,0.32), transparent 60%)',
        grain:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.95  0 0 0 0 0.9  0 0 0 0 0.78  0 0 0 0.18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        halftone:
          "radial-gradient(rgba(228,196,119,0.18) 1px, transparent 1.4px)",
        'dot-grid':
          "radial-gradient(rgba(228,196,119,0.16) 1px, transparent 1.2px)",
        scanlines:
          "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)",
        'brass-sweep':
          'linear-gradient(120deg, transparent 0%, rgba(228,196,119,0.7) 45%, rgba(252,232,165,0.95) 50%, rgba(228,196,119,0.7) 55%, transparent 100%)',
      },
      backgroundSize: {
        halftone: '14px 14px',
        'dot-grid': '22px 22px',
      },
    },
  },
  plugins: [],
};

export default config;
