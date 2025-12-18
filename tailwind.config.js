/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'la-palma': {
          DEFAULT: '#1A8917',
        },
      },
    },
  },
  plugins: [],
}