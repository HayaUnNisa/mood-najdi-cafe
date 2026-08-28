/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        najdi: {
          50: "#f4f7f4",
          100: "#e2ebe4",
          800: "#0f2c22",
          900: "#0a1f18",
          950: "#071510",
        },
        gold: {
          400: "#e0bd6b",
          500: "#cda355",
          600: "#b0863c",
          700: "#8c6a2e",
        },
        sand: {
          50: "#fbf8f1",
          100: "#f5efe0",
          200: "#ece0c4",
        },
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["Poppins", "ui-sans-serif", "system-ui"],
        arabic: ["Cairo", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #e0bd6b 0%, #b0863c 100%)",
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};
