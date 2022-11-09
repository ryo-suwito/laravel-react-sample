<?php

return [
    'color_theme' => env('COLOR_THEME'),
    'page_limit' => 50,
    'email' => [
        'from' => env('APP_FROM_EMAIL', 'noreply@smtemail.se'),
        'support' => env('APP_SUPPORT_EMAIL', 'support@smtemail.se'),
    ],
];
