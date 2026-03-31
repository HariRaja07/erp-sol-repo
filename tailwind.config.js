// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}', // Add this to scan all your JS/TSX files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
