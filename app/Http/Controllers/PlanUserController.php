<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePlanUserRequest;
use App\Http\Requests\UpdatePlanUserRequest;
use App\Models\Plan;
use App\Models\User;

class PlanUserController extends Controller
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
     * @param  \App\Http\Requests\StorePlanUserRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(StorePlanUserRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\PlanUser  $PlanUser
     * @return \Illuminate\Http\Response
     */
    public function show(Plan $Plan, User $user)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\PlanUser  $PlanUser
     * @return \Illuminate\Http\Response
     */
    public function edit(Plan $Plan, User $user)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdatePlanUserRequest  $request
     * @param  \App\Models\PlanUser  $PlanUser
     * @return \Illuminate\Http\Response
     */
    public function update(UpdatePlanUserRequest $request, Plan $Plan, User $user)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\PlanUser  $PlanUser
     * @return \Illuminate\Http\Response
     */
    public function destroy(Plan $Plan, User $user)
    {
        //
    }
}
