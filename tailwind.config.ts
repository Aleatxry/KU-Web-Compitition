import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1A56DB',
          dark: '#1044B8',
          light: '#EEF2FF',
        },
        crimson: {
          DEFAULT: '#C0233C',
          dark: '#9E1A30',
          light: '#FEF2F2',
        },
        star: '#F59E0B',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config