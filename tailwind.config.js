/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8f0f9',
          100: '#c5d8f0',
          200: '#9ebde6',
          300: '#77a2db',
          400: '#5a8ed4',
          500: '#3d7acd',
          600: '#3570c5',
          700: '#2b62bb',
          800: '#2253ab',
          900: '#1a3a5c',
        },
        surface: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
          950: '#0f2234',
        }
      }
    }
  },
  plugins: []
}
