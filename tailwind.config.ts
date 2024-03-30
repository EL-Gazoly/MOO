import type { Config } from "tailwindcss";
import {nextui} from '@nextui-org/react'


const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        "primary-light": "#1E1E1E",
        "primary-dark": "#E6E6E6",
      },
      fontFamily: {
        k2d : ['K2D', 'sans-serif'],
        ranchers: ['Ranchers', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif']
      }
    },
  },
  plugins: [nextui({
    themes:{
      light: {
        colors: {
          "primary" : {
            foreground: "#FFFFFF",
            DEFAULT: "#1E1E1E",
          }
        }
      },
      dark:{
        colors: {
          "primary" : {
            foreground: "#FFFFFF",
            DEFAULT: "#E6E6E6",
          }
        }
      }
    }
  })]
};
export default config;
