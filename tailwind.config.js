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
        'brand-red': "var(--color-red)",
        'brand-red-light': "var(--color-red-light)",
        'brand-brown': "var(--color-brown)",
        'brand-brown-light': "var(--color-brown-light)",
        'brand-yellow': "var(--color-yellow)",
        'brand-yellow-light': "var(--color-yellow-light)",
        'brand-teal': "var(--color-teal)",
        'brand-teal-light': "var(--color-teal-light)",
        'brand-blue': "var(--color-blue)",
        'brand-blue-light': "var(--color-blue-light)",
        'brand-purple': "var(--color-purple)",
        'brand-purple-light': "var(--color-purple-light)",
        'brand-neutral': "var(--color-neutral)",
        'brand-neutral-light': "var(--color-neutral-light)",
      },
      fontFamily: {
        sans: [
          'Roboto', // 'Nunito',
          ...defaultTheme.fontFamily.sans
        ],
      },
      fontSize: {
        h1: '40px',
        h3: '30px',
        h4: '26px',
        body2: '22px',
        caption1: '22px',
        caption2: '20px',
        button1: '20px',
      },
    },
  },

  plugins: [require('@tailwindcss/forms')],
};
