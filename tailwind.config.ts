import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        serenity: {
          blue: "#A1C4FD",
          sky: "#C2E9FB",
          lavender: "#E0C3FC",
          white: "#FFFFFF",
          dark: "#0F172A"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(30, 58, 138, 0.12)"
      },
      borderRadius: {
        xl: "1rem",
        '2xl': "1.25rem"
      }
    }
  },
  darkMode: 'class',
  plugins: [],
};

export default config;







