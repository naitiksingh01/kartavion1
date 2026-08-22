/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1B2A47',
        gold: '#D4AF37',
        silver: '#E0E4E8',
      }
    },
  },
  plugins: [],
};
