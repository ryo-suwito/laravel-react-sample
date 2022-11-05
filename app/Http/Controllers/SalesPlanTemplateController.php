<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSalesPlanTemplateRequest;
use App\Http\Requests\UpdateSalesPlanTemplateRequest;
use App\Models\SalesPlanTemplate;

class SalesPlanTemplateController extends Controller
{
    /**
     * Create the controller instance.
     *
     * @return void
     */
    public function __construct()
    {
        $this->authorizeResource(SalesPlanTemplate::class, 'sales-plan-templates');
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StoreSalesPlanTemplateRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(StoreSalesPlanTemplateRequest $request)
    {
        $data = $request->validated();

        try {
            SalesPlanTemplate::create($data);

            return response()->created();
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\SalesPlanTemplate  $salesPlanTemplate
     * @return \Illuminate\Http\Response
     */
    public function show(SalesPlanTemplate $salesPlanTemplate)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\SalesPlanTemplate  $salesPlanTemplate
     * @return \Illuminate\Http\Response
     */
    public function edit(SalesPlanTemplate $salesPlanTemplate)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateSalesPlanTemplateRequest  $request
     * @param  \App\Models\SalesPlanTemplate  $salesPlanTemplate
     * @return \Illuminate\Http\Response
     */
    public function update(UpdateSalesPlanTemplateRequest $request, SalesPlanTemplate $salesPlanTemplate)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\SalesPlanTemplate  $salesPlanTemplate
     * @return \Illuminate\Http\Response
     */
    public function destroy(SalesPlanTemplate $salesPlanTemplate)
    {
        //
    }
}
