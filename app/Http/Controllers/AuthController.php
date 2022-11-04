<?php

namespace App\Http\Controllers;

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
                'email' => $sso_user->user['mail'],
            ]);
            $user->name = $sso_user->name;
            $user->ms_open_id = $sso_user->id;
            $user->save();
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
            $this->logoutBySSO();
            auth()->guard()->logout();
            $request->session()->flush();

            return redirect()->route('dashboard.index');
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    private function logoutBySSO()
    {
        $azure_logout_url = Socialite::driver('azure')->getLogoutUrl(route('login'));
        Http::get($azure_logout_url); // logout to azure
    }
}
