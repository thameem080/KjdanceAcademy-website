/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#060606',
          dark: '#0e0e0e',
          card: '#141414',
          card2: '#1a1a1a',
          red: '#D90000',
          red2: '#FF1A1A',
          orange: '#FF7A00',
          orange2: '#FF9533',
          crimson: '#8B0000',
          white: '#FFFFFF',
          ivory: '#F5F0EB',
          muted: '#707070',
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'sans-serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        syne: ['"Syne"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
