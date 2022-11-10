<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SalesTemplateController extends Controller
{
    public function index()
    {
        try {
            return inertia('SalesTemplate/Index');
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function create()
    {
        try {
            return inertia('SalesTemplate/SalesTemplateAdd');
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function store()
    {

    }

    public function show($sales_template)
    {
        try {
            return inertia('SalesTemplate/SalesTemplateView');
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function edit($sales_template)
    {

    }

    public function destroy($sales_template)
    {

    }
}
