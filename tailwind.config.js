/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "fuego-orange": {
          50: "#fef7f4",
          500: "#F26821"
        },
        "flash-orange": { 50: "#fffbf2", 500: "#FAAA00" },
        "bitter-green": "#70C736"
      },
    },
  },
  plugins: [],
}

