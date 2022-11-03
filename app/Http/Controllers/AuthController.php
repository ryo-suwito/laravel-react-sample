<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\InvalidStateException;

class AuthController extends Controller
{
    public function login()
    {
        return Socialite::driver('azure')->redirect();
    }

    public function authenticated(Request $request)
    {
        try {
            $ms_user = Socialite::with('azure')->user();
            $user = User::firstOrNew([
                'email' => $ms_user->email,
                'ms_open_id' => $ms_user->id,
            ]);
            $user->name = $ms_user->name;
            $user->save();
            $user->refresh();

            auth()->login($user);

            return redirect()->route('home');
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
        auth()->guard()->logout();
        $request->session()->flush();
        $azureLogoutUrl = Socialite::driver('azure')->getLogoutUrl(route('login'));
        return redirect($azureLogoutUrl);
    }
}
