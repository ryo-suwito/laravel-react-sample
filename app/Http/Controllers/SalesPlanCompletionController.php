<?php

namespace App\Http\Controllers;

use App\Models\Plan;

class SalesPlanCompletionController extends Controller
{
    public function index(Plan $plan)
    {
        return redirect()->route('plans.completion.fill.step1', $plan);
    }

    public function fillStep1(Plan $plan)
    {
        try {
            $data['plan'] = $plan;
            return inertia('SalesPlanCompletion/CompletionStep1', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }
}