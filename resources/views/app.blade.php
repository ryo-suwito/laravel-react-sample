<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title inertia>{{ config('app.name', 'Laravel') }}</title>

    <!-- Fonts -->
    <link rel="stylesheet" href="https://fonts.bunny.net/css2?family=Nunito:wght@400;600;700&display=swap">

    <!-- Scripts -->
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.tsx'])
    @inertiaHead
    <!--  "resources/js/modules/{$page['component']}.tsx" -->
  </head>
  <body class="font-sans antialiased">
    @inertia
    <style lang="text/css">
      :root {
        --color-primary: {{ config('smt.color_themes.primary') }};
        --color-secondary: {{ config('smt.color_themes.secondary') }};
        --color-success: {{ config('smt.color_themes.success') }};
        --color-info: {{ config('smt.color_themes.info') }};
        --color-error: {{ config('smt.color_themes.error') }};
        --color-warning: {{ config('smt.color_themes.warning') }};
      }
    </style>
  </body>
</html>
