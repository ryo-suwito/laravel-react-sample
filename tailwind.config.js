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

        // from figma screens
        'brand-dark-1': "var(--color-dark-1)",
        'brand-grey-menu': "var(--color-grey-menu)",
        'brand-box-stroke-1': "var(--color-box-stroke-1)",
      },
      fontFamily: {
        sans: [
          'Open Sans',
          ...defaultTheme.fontFamily.sans
        ],
      },
      fontSize: {
        h1: '36px',
        h2: '24px',
        h3: '20px',
        h4: '16px',
        body: '14px',
        base: '14px',
        caption: '12px',
      },
    },
  },

  plugins: [require('@tailwindcss/forms')],
};
