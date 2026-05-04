/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
    colors: {
  primary: "#4CAF50",        // main green (clean + medical)
  lightgreen: "#F1F8F4",     // very light background
  softgreen: "#C8E6C9",      // soft card bg
  accentgreen: "#81C784",    // hover / highlight

      },
    },
  },
  plugins: [],
}