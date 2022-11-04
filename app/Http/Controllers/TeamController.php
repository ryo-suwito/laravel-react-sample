<?php

namespace App\Http\Controllers;

use App\Models\User;

// NOTE: methods not final (for UI purpose only), can move to intended controller later
class TeamController extends Controller
{
    public function index()
    {
        try {
            return inertia('Team/Index', []);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function addMember()
    {
        try {
            $lineManagers = User::role('Sales Manager')->get();

            return inertia('Team/MemberAdd', []);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function memberOverview($member)
    {
        try {
            return inertia('Team/MemberOverview', []);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }
}
