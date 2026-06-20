/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        avax: {
          DEFAULT: '#E84142',
          dark: '#b32223',
          light: '#ff6b6c',
        },
        cyber: {
          bg: '#0a0a0c',
          card: 'rgba(20, 20, 25, 0.65)',
          border: 'rgba(255, 255, 255, 0.08)',
          glow: 'rgba(232, 65, 66, 0.15)',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
