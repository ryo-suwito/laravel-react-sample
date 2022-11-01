const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
    './storage/framework/views/*.php',
    './resources/views/**/*.blade.php',
    './resources/js/**/*.tsx',
  ],

  theme: {
    extend: {
      colors: {
        'red-light': '#d5adad',
        'red': '#b16160',
        'brown': '#827562',
        'brown-light': '#cabaa1',
        'yellow': '#ebb636',
        'yellow-light': '#efd9a8',
        'teal': '#94bfb5',
        'teal-light': '#c6dbd6',
        'blue': '#57849c',
        'blue-light': '#afc2c8',
        'purple': '#877094',
        'purple-light': '#c1b8cb',
        'neutral': '#4d4d4d',
        'neutral-light': '#f5f6f1',
      },
      fontFamily: {
        sans: ['Nunito', ...defaultTheme.fontFamily.sans],
      },
    },
  },

  plugins: [require('@tailwindcss/forms')],
};
