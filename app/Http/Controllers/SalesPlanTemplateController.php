<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SalesPlanTemplateController extends Controller
{
    public function index()
    {
        try {
            return inertia('SalesPlanTemplate/Index');
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function create()
    {
        try {
            return inertia('SalesPlanTemplate/SalesPlanTemplateAdd');
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function show($sales_plan_template)
    {
        try {
            return inertia('SalesPlanTemplate/SalesPlanTemplateView');
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }
}
