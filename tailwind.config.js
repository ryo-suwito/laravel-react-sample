const defaultTheme = require('tailwindcss/defaultTheme');

const brandColors = {
  red_light: '#d5adad',
  red: '#b16160',
  brown: '#827562',
  brown_light: '#cabaa1',
  yellow: '#ebb636',
  yellow_light: '#efd9a8',
  teal: '#94bfb5',
  teal_light: '#c6dbd6',
  blue: '#57849c',
  blue_light: '#afc2c8',
  purple: '#877094',
  purple_light: '#c1b8cb',
  neutral: '#4d4d4d',
  neutral_light: '#f5f6f1',
}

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
        'primary': "var(--color-primary)",
        'secondary': "var(--color-secondary)",
        'success': "var(--color-success)",
        'info': "var(--color-info)",
        'error': "var(--color-error)",
        'warning': "var(--color-warning)",
        'red': brandColors.red,
        'red-light': brandColors.red_light,
        'brown': brandColors.brown,
        'brown-light': brandColors.brown_light,
        'yellow': brandColors.yellow,
        'yellow-light': brandColors.yellow_light,
        'teal': brandColors.teal,
        'teal-light': brandColors.teal_light,
        'blue': brandColors.blue,
        'blue-light': brandColors.blue_light,
        'purple': brandColors.purple,
        'purple-light': brandColors.purple_light,
        'neutral': brandColors.neutral,
        'neutral-light': brandColors.neutral_light,
      },
      fontFamily: {
        sans: ['Nunito', ...defaultTheme.fontFamily.sans],
      },
    },
  },

  plugins: [require('@tailwindcss/forms')],
};
