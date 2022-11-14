<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSalesTemplateRequest;
use App\Http\Requests\UpdateSalesTemplateRequest;
use App\Models\SalesTemplate;

class SalesTemplateController extends Controller
{
    /**
     * Create the controller instance.
     *
     * @return void
     */
    public function __construct()
    {
        $this->authorizeResource(SalesTemplate::class);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        try {
            $sales_templates = SalesTemplate::select('id', 'name')->get();

            return inertia('SalesTemplate/Index', compact('sales_templates'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        try {
            return inertia('SalesTemplate/SalesTemplateAdd');
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StoreSalesTemplateRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(StoreSalesTemplateRequest $request)
    {
        $data = $request->validated();

        try {
            SalesTemplate::create([
                ...$data,
                'tenant_id' => getTenantId(),
            ]);

            return response()->created();
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\SalesTemplate  $salesTemplate
     * @return \Illuminate\Http\Response
     */
    public function show(SalesTemplate $salesTemplate)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\SalesTemplate  $salesTemplate
     * @return \Illuminate\Http\Response
     */
    public function edit(SalesTemplate $salesTemplate)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateSalesTemplateRequest  $request
     * @param  \App\Models\SalesTemplate  $salesTemplate
     * @return \Illuminate\Http\Response
     */
    public function update(UpdateSalesTemplateRequest $request, SalesTemplate $salesTemplate)
    {
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\SalesTemplate  $salesTemplate
     * @return \Illuminate\Http\Response
     */
    public function destroy(SalesTemplate $salesTemplate)
    {
        try {
            $salesTemplate->delete();
            return redirect()->route('sales-templates.index')->with('message', 'Sales plan template deleted');
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }
}
