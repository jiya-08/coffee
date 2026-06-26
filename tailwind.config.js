/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#D91F1F',
          hover: '#B51717',
        },
        coffee: {
          light: '#523B2F',
          DEFAULT: '#3B2418',
          dark: '#24130C',
        },
        gold: {
          light: '#E5C158',
          DEFAULT: '#C9A227',
          dark: '#A3801B',
        },
        cream: {
          light: '#FFFDF9',
          DEFAULT: '#F8F3EE',
          dark: '#E8E1D9',
        },
        beige: {
          DEFAULT: '#FFF9F5',
          dark: '#F5ECE5',
        },
        darkbg: {
          DEFAULT: '#1E140F',
          card: '#291C15',
          hover: '#38261E',
        }
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
