import tailwindForms from '@tailwindcss/forms';
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ['**/*.pug', '**/assets/**/*.js'],
  theme: {
    extend: {
      colors: {
        'ibs-green': {
          50: '#f5fae9',
          100: '#eaf5d2',
          200: '#d3e8a4',
          300: '#bada74',
          400: '#a3ce46',
          500: '#94c11f',
          600: '#78991a',
          700: '#5b7317',
          800: '#3f5013',
          900: '#25300d',
        },
        'ibs-blue': {
          50: '#e8f5fc',
          100: '#d4edf9',
          200: '#a8d8f4',
          300: '#7dc3ee',
          400: '#57b6ea',
          500: '#40b7ea',
          600: '#3490bb',
          700: '#296c8b',
          800: '#1d4b5e',
          900: '#112835',
        },
      },
      dropShadow: {
        glow: [
          '0 0px 20px rgba(255, 255, 255, 0.35)',
          '0 0px 65px rgba(255, 255, 255, 0.2)',
        ],
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [tailwindForms],
};
