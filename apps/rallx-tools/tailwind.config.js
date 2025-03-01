const { Theme } = require('../../configs/rallx-purple-theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: Theme,
    },
  },
  plugins: [],
};
