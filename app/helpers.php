<?php

if (! function_exists('getSystemTheme')) {
    function getSystemTheme()
    {
        return config('smt.color_themes');
    }
}

if (! function_exists('getTenantId')) {
    function getTenantId()
    {
        return session('tenant_id', auth()->user()->tenant_id);
    }
}

if (! function_exists('setTenantId')) {
    function setTenantId($tenant_id = null)
    {
        $tenant_id = $tenant_id ?? auth()->user()->tenant_id;
        session()->put('tenant_id', $tenant_id);
    }
}
