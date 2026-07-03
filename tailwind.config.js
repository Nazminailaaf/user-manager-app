/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f5f6f8',
          100: '#e9ebef',
          200: '#cfd3dc',
          300: '#a7aebd',
          400: '#78829a',
          500: '#5a6478',
          600: '#454d5f',
          700: '#383e4d',
          800: '#252a35',
          900: '#181b22',
        },
        signal: {
          50: '#eef4ff',
          100: '#dbe6fe',
          200: '#bccffd',
          300: '#8babfb',
          400: '#5480f6',
          500: '#2f5cec',
          600: '#1f42d1',
          700: '#1c36a8',
          800: '#1c3086',
          900: '#1b2c6a',
        },
        clay: '#e07a5f',
      },
      fontFamily: {
        display: ['"Poppins"', 'system-ui', 'sans-serif'],
        body: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
