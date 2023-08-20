/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      backgroundImage: {
        'lightMode-larage': "url('/src/assets/images/Light Landing Page.png')",
        'lightMode-small': "url('/src/`assets/images/Light Landing Page Mobile.png')",
        'darkMode-larage': "url('/src/assets/images/Dark Landing Page.png')",
        'darkMode-small': "url('/src/assets/images/Dark Landing Page Mobile.png')",
      }
    },
  },
  plugins: [],
}