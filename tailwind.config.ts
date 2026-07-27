import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1877F2",
          dark: "#166FE5",
          light: "#E7F0FF",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#F0F2F5",
        },
        "surface-dark": {
          DEFAULT: "#18191A",
          alt: "#242526",
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
