/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1", // Indigo-500
        secondary: "#0f172a", // Slate-900
        accent: "#f43f5e", // Rose-500
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
