/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sep: {
          yellow: '#FFD100',
          'yellow-hover': '#E6BC00',
          dark: '#0B0F17',
          card: '#161B26',
          border: '#2A3245',
          text: '#F3F4F6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
