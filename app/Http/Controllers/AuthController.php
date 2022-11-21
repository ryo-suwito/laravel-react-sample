<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Models\Tenant;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\InvalidStateException;

class AuthController extends Controller
{
    public function login()
    {
        try {
            return inertia('Auth/Index', []);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function loginBySSO()
    {
        try {
            return Socialite::driver('azure')->redirect();
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function authenticatedBySSO(Request $request)
    {
        try {
            $sso_user = Socialite::with('azure')->user();
            $user = User::firstOrNew([
                'email' => $sso_user->email,
            ]);
            $user->first_name = $sso_user->user['givenName'];
            $user->last_name = $sso_user->user['surname'];
            $user->ms_open_id = $sso_user->id;
            $user->tenant_id = Tenant::whereName('3S')->first()->id;
            $user->save();
            $user->assignRole(Role::STAFF);
            $user->refresh();

            auth()->login($user);

            return redirect()->route('dashboard.index');
        } catch (\Throwable $th) {
            if ($th instanceof InvalidStateException) {
                // redirect to logout
                return redirect()->route('logout');
            }
            report($th);
            abort(500);
        }
    }

    public function logout(Request $request)
    {
        try {
            auth()->guard()->logout();
            $request->session()->flush();

            return redirect()->route('dashboard.index');
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }
}
