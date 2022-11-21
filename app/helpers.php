<?php

if (!function_exists('getSystemTheme')) {
    function getSystemTheme()
    {
        return config('smt.color_themes');
    }
}