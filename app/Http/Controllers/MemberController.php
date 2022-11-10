<?php

namespace App\Http\Controllers;

use App\Models\User;

class MemberController extends Controller
{
    public function dashboard(User $member)
    {
        try {
            $personal_info = $member->personalInfo();
            return inertia('Team/MemberDashboard', compact('personal_info'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function salesPlan(User $member)
    {
        try {
            $personal_info = $member->personalInfo();
            return inertia('Team/MemberSalesPlan', compact('personal_info'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function performance(User $member)
    {
        try {
            $data = [];
            return inertia('Team/MemberPerformance', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function team(User $member)
    {
        try {
            $data = [];
            return inertia('Team/MemberTeam', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }
}
