<?php

namespace App\Http\Middleware;

use App\Models\Permission;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tightenco\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return string|null
     */
    public function version(Request $request)
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return mixed[]
     */
    public function share(Request $request)
    {
        return array_merge(parent::share($request), [
            'auth_user' => function () use ($request) {
                if (auth()->check()) {
                    $return = $request->user()->toArray();

                    $allPermissions = Permission::all();

                    $return['can'] = $allPermissions->mapWithKeys(function ($permission) use ($request) {
                        return [$permission->name => $request->user()->can($permission->name)];
                    })->toArray();

                    return $return;
                }

                return null;
            },
            'theme' => fn () => config('smt.color_theme'), // this value should comes from database.
            'flash' => [
                'message' => fn () => $request->session()->get('message'),
                'error' => fn () => $request->session()->get('error'),
                'warning' => fn () => $request->session()->get('warning'),
            ],
            'menu_items' => $this->getMenuItems($request),
        ]);
    }

    private function getMenuItems($request)
    {
        if (auth()->check()) {
            return collect([
                true ? [
                    'id' => 'Dashboard',
                    'active' => $request->route()->named('dashboard.index'),
                    'url' => route('dashboard.index'),
                ] : null,
                $request->user()->can(Permission::LIST_USERS) ? [
                    'id' => 'Teams',
                    'active' => $request->route()->named('teams.*'),
                    'url' => route('teams.index'),
                ] : null,
                true ? [
                    'id' => 'Sales Plan',
                    'active' => $request->route()->named('sales-plan-templates.*'),
                    'url' => route('sales-plan-templates.index'),
                ] : null,
            ])->filter(fn($item) => $item != null)->toArray();
        }

        return [];
    }
}
