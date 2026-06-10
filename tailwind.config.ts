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
          400: '#d8b25c',
          500: '#c89b3c',
          600: '#a37b27',
        },
        cantina: {
          DEFAULT: '#7a1c1c',
          600: '#7a1c1c',
          700: '#5e1414',
        },
        bone: {
          DEFAULT: '#f4f1ea',
          50: '#fbfaf6',
          100: '#f4f1ea',
          200: '#e6e0d2',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'norteno-gradient': 'linear-gradient(180deg, #0a0a0a 0%, #1a0e08 55%, #2b1810 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
