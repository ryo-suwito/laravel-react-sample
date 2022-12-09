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
        'main-bg': "var(--color-bg)", // background
        'main-fg': "var(--color-fg)", // foreground
        'primary': "var(--color-primary)",
        'secondary': "var(--color-secondary)",
        'success': "var(--color-success)",
        'info': "var(--color-info)",
        'error': "var(--color-error)",
        'warning': "var(--color-warning)",
        'red': "var(--color-red)",
        'red-light': "var(--color-red-light)",
        'brown': "var(--color-brown)",
        'brown-light': "var(--color-brown-light)",
        'yellow': "var(--color-yellow)",
        'yellow-light': "var(--color-yellow-light)",
        'teal': "var(--color-teal)",
        'teal-light': "var(--color-teal-light)",
        'blue': "var(--color-blue)",
        'blue-light': "var(--color-blue-light)",
        'purple': "var(--color-purple)",
        'purple-light': "var(--color-purple-light)",
        'neutral': "var(--color-neutral)",
        'neutral-light': "var(--color-neutral-light)",
      },
      fontFamily: {
        sans: [
          'Roboto', // 'Nunito',
          ...defaultTheme.fontFamily.sans
        ],
      },
    },
  },

  plugins: [require('@tailwindcss/forms')],
};
