/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe7ff",
          500: "#1f4fd8",
          600: "#00298d",
          700: "#001f6b",
        },
      },
    },
  },
  plugins: [],
};
