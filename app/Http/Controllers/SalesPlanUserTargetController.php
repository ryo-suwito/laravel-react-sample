<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTargetRequest;
use App\Http\Requests\UpdateTargetRequest;
use App\Models\SalesPlan;
use App\Models\Target;
use App\Models\User;

class SalesPlanUserTargetController extends Controller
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
     * @param  \App\Http\Requests\StoreTargetRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(StoreTargetRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Target  $Target
     * @return \Illuminate\Http\Response
     */
    public function show(SalesPlan $salesPlan, User $user, Target $target)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Target  $Target
     * @return \Illuminate\Http\Response
     */
    public function edit(SalesPlan $salesPlan, User $user, Target $target)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateTargetRequest  $request
     * @param  \App\Models\Target  $Target
     * @return \Illuminate\Http\Response
     */
    public function update(UpdateTargetRequest $request, SalesPlan $salesPlan, User $user, Target $target)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Target  $Target
     * @return \Illuminate\Http\Response
     */
    public function destroy(SalesPlan $salesPlan, User $user, Target $target)
    {
        //
    }
}
