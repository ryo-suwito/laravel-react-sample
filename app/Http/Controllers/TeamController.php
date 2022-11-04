<?php

namespace App\Http\Controllers;

use App\Models\Role;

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
            $user = auth()->user();

            // Get Line Manager.
            // What is Line Manager?
            // Just get all children and self for now.
            // Not sure if needs to get all descendents
            $lineManagers = $user->childrenAndSelf;

            $roles = Role::find([2, 3]);

            return inertia('Team/MemberAdd', compact('lineManagers', 'roles'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function saveMember()
    {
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
