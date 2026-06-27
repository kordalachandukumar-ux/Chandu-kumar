/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc8fc',
          400: '#38acf8',
          500: '#0e91eb',
          600: '#0273ca',
          700: '#035ca3',
          800: '#074e87',
          900: '#0c4170',
          950: '#08192f', // Premium Navy
        },
        navy: {
          800: '#0f172a', // Slate 900
          900: '#0b1329', // Rich deep navy
          950: '#060c1d', // Ultra dark background
        },
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
