/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fbf6e9',
          100: '#f5ead0',
          200: '#ead2a1',
          300: '#deb673',
          400: '#d4a85f',
          500: '#c89c5a',
          600: '#a47e44',
          700: '#7c5f33',
          800: '#5c4626',
          900: '#3a2c17',
        },
        coal: {
          50: '#f5f5f4',
          100: '#e7e5e4',
          200: '#a8a29e',
          300: '#57534e',
          500: '#2a2a2a',
          600: '#1f1f1f',
          700: '#181818',
          800: '#121212',
          900: '#0a0a0a',
          950: '#050505',
        },
        cream: {
          50: '#fbf9f4',
          100: '#f5f1e8',
          200: '#ece4d0',
          300: '#d8caa3',
          500: '#a8a298',
          700: '#56524b',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Tajawal', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'Tajawal', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        arabic: ['Tajawal', 'ui-sans-serif', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '.25em',
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(212,168,95,0.4)',
        deep: '0 30px 60px -20px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
};
