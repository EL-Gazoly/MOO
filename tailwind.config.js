/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    fontFamily: {
      'k2d': ['K2D', 'sans-serif'],
      'ranchers': ['Ranchers', 'sans-serif'],
    },
    extend: {
      backgroundImage: {
        'lightMode-larage': "url('/src/assets/images/Light Landing Page.png')",
        'lightMode-small': "url('/src/`assets/images/Light Landing Page Mobile.png')",
        'darkMode-larage': "url('/src/assets/images/Dark Landing Page.png')",
        'darkMode-small': "url('/src/assets/images/Dark Landing Page Mobile.png')",
      },
      colors: {
        'lightMode-primary' : '#1E1E1E',
        'darkMode-primary' : '#E6E6E6',
      },
    },
  },
  plugins: [require("daisyui")],
}