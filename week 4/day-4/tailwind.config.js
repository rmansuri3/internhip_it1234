/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4B7BEC",
        secondary: "#A55EEA",
        accent: "#20BF6B",
        background: "#F4F6F7",
      },
    },
  },
  plugins: [],
};
