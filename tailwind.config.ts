import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ine: {
          50: "#f5f7fb",
          100: "#e8ecf6",
          500: "#8b1a3a",
          600: "#7a1634",
          700: "#61122a",
          800: "#4a0e20",
          900: "#2f0915",
        },
        accent: {
          400: "#d4a24c",
          500: "#c28a2c",
          600: "#a87424",
        },
      },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
