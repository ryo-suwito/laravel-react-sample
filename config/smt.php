<?php

return [
    'color_theme' => env('COLOR_THEME'),
    'page_limit' => 50,
    'email' => [
        'from' => env('APP_FROM_EMAIL', 'noreply@smtemail.se'),
        'support' => env('APP_SUPPORT_EMAIL', 'support@smtemail.se'),
    ],
    'review_cycles' => [
        1 => 'Weekly',
        2 => 'Monthly',
        3 => 'Bi-Monthly',
        4 => 'Quarterly',
        5 => 'Annually',
        6 => 'Half-Yearly',
    ],
    'plan_status' => [
        1 => 'Drafted',
        2 => 'Pending Approval',
        3 => 'Approved',
    ],
    'segments' => [
        'primary' => [
            'default_entries' => 3,
        ],
        'secondary' => [
            'default_entries' => 2,
        ],
    ],
];
