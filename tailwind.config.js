/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "light-primary": "#B8C1EC",
        "light-secondary": "#A4B0E8",
        "light-background": "#F0F4FF",
        "light-text": "#2E354F",
        "dark-primary": "#47537C",
        "dark-secondary": "#5E6B93",
        "dark-background": "#2E354F",
        "dark-text": "#E9F0FF",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },

      boxShadow: {
        soft: "5px 5px 10px #d8dbe6, -5px -5px 10px #ffffff",
        "soft-hover": "3px 3px 6px #d8dbe6, -3px -3px 6px #ffffff",
        "soft-dark": "5px 5px 10px #22273a, -5px -5px 10px #3a4364",
        "soft-dark-hover": "3px 3px 6px #22273a, -3px -3px 6px #3a4364",
      },
      animation: {
        "coin-pop": "coin-pop 0.3s ease-in-out",
      },
      keyframes: {
        "coin-pop": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.2)" },
        },
      },
    },
  },
  plugins: [],
};
