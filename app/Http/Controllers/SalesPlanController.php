<?php

namespace App\Http\Controllers;

use App\Enums\ReviewCycle;
use App\Enums\SalesPlanStatus;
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
        try {
            $data['active'] = SalesPlan::whereStatus(SalesPlanStatus::ACTIVE)->first();
            $data['historic_plans'] = SalesPlan::whereNotNull('completed_on')->get();
            $data['to_be_completed'] = SalesPlan::whereDate('due_date', '>', today())->get();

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
     * @param  \App\Http\Requests\StoreSalesPlanRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(StoreSalesPlanRequest $request)
    {
        $data = $request->validated();

        try {
            $salesPlan = new SalesPlan();
            $salesPlan->name = $data['name'];
            $salesPlan->tenant_id = getTenantId();
            $salesPlan->sales_template_id = $data['sales_template'];
            $salesPlan->review_cycle = $data['review_cycle'];
            $salesPlan->plan_type = $data['plan_type'];
            $salesPlan->start_date = $data['start_date'];
            $salesPlan->end_date = $data['end_date'];
            $salesPlan->due_date = $data['due_date'];
            $salesPlan->status = $data['status'];
            $salesPlan->save();

            return response()->created();
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Http\Response
     */
    public function show(SalesPlan $salesPlan)
    {
        try {
            // TODO: to be reviewd.
            $data['salesPlan'] = $salesPlan;

            return inertia('SalesPlan/Details', $data);
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Http\Response
     */
    public function edit(SalesPlan $salesPlan)
    {
        try {
            // TODO: to be reviewd.
            $data['salesPlan'] = $salesPlan;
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
     * @param  \App\Http\Requests\UpdateSalesPlanRequest  $request
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Http\Response
     */
    public function update(UpdateSalesPlanRequest $request, SalesPlan $salesPlan)
    {
        $data = $request->validated();

        try {
            $salesPlan->update($data);
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Http\Response
     */
    public function destroy(SalesPlan $salesPlan)
    {
        try {
            // TODO: to be reviewed.
            $salesPlan->delete();
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }
}
