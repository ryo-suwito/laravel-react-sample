<?php

namespace App\Http\Controllers;

use App\Enums\PlanStatus;
use App\Enums\ReviewCycle;
use App\Http\Requests\StorePlanRequest;
use App\Http\Requests\UpdatePlanRequest;
use App\Http\Resources\SalesPlanResource;
use App\Models\Plan;

class PlanController extends Controller
{
    public function __construct()
    {
        $this->authorizeResource(Plan::class);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        try {
            $data['active'] = new SalesPlanResource(Plan::whereStatus(PlanStatus::ACTIVE)->first());
            $data['historic_plans'] = SalesPlanResource::collection(Plan::whereNotNull('completed_on')->get());
            $data['to_be_completed'] = SalesPlanResource::collection(Plan::whereDate('due_date', '>', today())->get());

            return inertia('SalesPlan/Index', $data);
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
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
            // TODO: to be reviewd.
            $data['review_cycles'] = ReviewCycle::cases();

            return inertia('SalesPlan/Form', $data);
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StorePlanRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(StorePlanRequest $request)
    {
        $data = $request->validated();

        try {
            $Plan = new Plan();
            $Plan->name = $data['name'];
            $Plan->tenant_id = getTenantId();
            $Plan->template_id = $data['template'];
            $Plan->review_cycle = $data['review_cycle'];
            $Plan->plan_type = $data['plan_type'];
            $Plan->start_date = $data['start_date'];
            $Plan->end_date = $data['end_date'];
            $Plan->due_date = $data['due_date'];
            $Plan->status = $data['status'];
            $Plan->save();

            return response()->created();
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Plan  $Plan
     * @return \Illuminate\Http\Response
     */
    public function show(Plan $Plan)
    {
        try {
            // TODO: to be reviewd.
            $data['Plan'] = $Plan;

            return inertia('SalesPlan/Details', $data);
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Plan  $Plan
     * @return \Illuminate\Http\Response
     */
    public function edit(Plan $Plan)
    {
        try {
            // TODO: to be reviewd.
            $data['Plan'] = $Plan;
            $data['review_cycles'] = ReviewCycle::cases();

            return inertia('SalesPlan/Form', $data);
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdatePlanRequest  $request
     * @param  \App\Models\Plan  $Plan
     * @return \Illuminate\Http\Response
     */
    public function update(UpdatePlanRequest $request, Plan $Plan)
    {
        $data = $request->validated();

        try {
            $Plan->update($data);
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Plan  $Plan
     * @return \Illuminate\Http\Response
     */
    public function destroy(Plan $Plan)
    {
        try {
            // TODO: to be reviewed.
            $Plan->delete();
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }
}
