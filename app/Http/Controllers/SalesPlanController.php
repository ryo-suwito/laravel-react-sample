<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSalesPlanRequest;
use App\Http\Requests\UpdateSalesPlanRequest;
use App\Models\SalesPlan;

class SalesPlanController extends Controller
{
    public function __construct()
    {
        $this->authorizeResource(SalesPlan::class);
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
     * @param  \App\Http\Requests\StoreSalesPlanRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(StoreSalesPlanRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Http\Response
     */
    public function show(SalesPlan $salesPlan)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Http\Response
     */
    public function edit(SalesPlan $salesPlan)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateSalesPlanRequest  $request
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Http\Response
     */
    public function update(UpdateSalesPlanRequest $request, SalesPlan $salesPlan)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Http\Response
     */
    public function destroy(SalesPlan $salesPlan)
    {
        //
    }

    public function publish(SalesPlan $salesPlan)
    {
        try {
            $salesPlan->publish();
        } catch (\Throwable $th) {
            //throw $th;
        }
    }
}
