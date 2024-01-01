const tailwindForms = require('@tailwindcss/forms');

const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['**/*.pug', '**/statics/**/*.js'],
  theme: {
    extend: {
      colors: {
        'ibs-green': {
          50: '#f1f6e1',
          100: '#ebf3d5',
          200: '#d7e6ac',
          300: '#c2da82',
          400: '#accd57',
          500: '#94c11f',
          600: '#75971f',
          700: '#576f1d',
          800: '#3b4a18',
          900: '#212711',
        },
        'ibs-blue': {
          50: '#e8f5fc',
          100: '#dff0fb',
          200: '#bfe2f7',
          300: '#9cd4f3',
          400: '#75c5ee',
          500: '#40b7ea',
          600: '#388fb6',
          700: '#2f6a85',
          800: '#244657',
          900: '#17252d',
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
