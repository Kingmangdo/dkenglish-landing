import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-noto)"]
      },
      colors: {
        brand: {
          50: "#f2f4f8",
          100: "#e1e6ef",
          200: "#c3ccdd",
          300: "#9aa9c4",
          400: "#6f86ab",
          500: "#4f6795",
          600: "#3f5280",
          700: "#2f3e66",
          800: "#23304f",
          900: "#172238"
        }
      },
      boxShadow: {
        soft: "0 10px 40px rgba(24, 32, 56, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

