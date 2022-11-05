<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        try {
            return inertia('Dashboard/Index', []);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }
}
