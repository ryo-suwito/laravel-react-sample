<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSalesPlanUserRequest;
use App\Http\Requests\UpdateSalesPlanUserRequest;
use App\Models\SalesPlan;
use App\Models\User;

class SalesPlanUserController extends Controller
{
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
     * @param  \App\Http\Requests\StoreSalesPlanUserRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(StoreSalesPlanUserRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\SalesPlanUser  $salesPlanUser
     * @return \Illuminate\Http\Response
     */
    public function show(SalesPlan $salesPlan, User $user)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\SalesPlanUser  $salesPlanUser
     * @return \Illuminate\Http\Response
     */
    public function edit(SalesPlan $salesPlan, User $user)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateSalesPlanUserRequest  $request
     * @param  \App\Models\SalesPlanUser  $salesPlanUser
     * @return \Illuminate\Http\Response
     */
    public function update(UpdateSalesPlanUserRequest $request, SalesPlan $salesPlan, User $user)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\SalesPlanUser  $salesPlanUser
     * @return \Illuminate\Http\Response
     */
    public function destroy(SalesPlan $salesPlan, User $user)
    {
        //
    }
}
