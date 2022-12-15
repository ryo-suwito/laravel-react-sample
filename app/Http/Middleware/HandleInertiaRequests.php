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
            'locale' => app()->getLocale(),
            'auth_user' => function () use ($request) {
                if (auth()->check()) {
                    $return = $request->user()->toArray();

                    $allPermissions = Permission::all();

                    $return['can'] = $allPermissions->mapWithKeys(function ($permission) use ($request) {
                        return [$permission->name => $request->user()->can($permission->name)];
                    })->toArray();

                    $return['is_sd'] = $request->user()->isSalesDirector;
                    $return['is_sm'] = $request->user()->isSalesManager;
                    $return['is_sr'] = $request->user()->isSalesRep;
                    $return['is_staff'] = $request->user()->isStaff;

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
        ]);
    }
}
