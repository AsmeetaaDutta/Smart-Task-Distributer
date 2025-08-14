/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px rgba(0, 0, 0, 0.1)',
        glass: '0 8px 32px rgba(31, 38, 135, 0.37)',
      },
      colors: {
        glassWhite: 'rgba(255, 255, 255, 0.2)',
        glassDark: 'rgba(0, 0, 0, 0.2)',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
