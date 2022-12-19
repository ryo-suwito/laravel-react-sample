<?php

namespace App\Http\Controllers;

use App\Enums\PlanStatus;
use App\Http\Requests\StorePlanRequest;
use App\Http\Resources\SalesPlanResource;
use App\Http\Requests\Objectives\GetJsonObjectiveRequest;
use App\Http\Requests\Objectives\StoreObjectiveRequest;
use App\Http\Requests\Objectives\UpdateObjectiveRequest;
use App\Http\Requests\Objectives\DeleteObjectiveRequest;
use App\Models\Plan;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class SalesPlanCompletionController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $plan = Plan::where('status', PlanStatus::ACTIVE)->first();

        return redirect()->route('plans.completion.fill.step1', $plan);
    }

    public function getObjectives(GetJsonObjectiveRequest $request)
    {
        $objectives = Objective::paginate($request->per_page ?? 10, ['*'], 'page', $request->page ?? 1);
        if ($request->sort_by) {
            $objectives = $objectives->sortBy($request->sort_by ?? 'id', SORT_REGULAR, $request->sort_order === 'desc');
        }
        return response()->json($objectives);
    }    
    public function storeObjectives(StoreObjectiveRequest $request)
    {
        Objective::create($request->validated());
        return response()->created();
    }
    public function updateObjective(UpdateObjectiveRequest $request, Objective $objective)
    {
        $objective->update($request->validated());
        return response()->updated();
    }
    public function deleteObjectives(DeleteObjectiveRequest $request, Objective $objective)
    {
        $objective->delete();
        return response()->deleted();
    }
    /**
     * Show the form for filling step 1 of the sales plan completion process.
     *
     * @param  \App\Models\Plan  $plan
     * @return \Illuminate\Http\Response
     */
    public function fillStep1(Plan $plan)
    {
        try {
            $data['plan'] = $plan;
            return inertia('SalesPlanCompletion/CompletionStep1', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Display the second step of the sales plan completion form.
     *
     * @param \App\Models\Plan $plan The sales plan to complete.
     * @return \Inertia\Response
     */
    public function fillStep2(Plan $plan)
    {
        try {
            $data['plan'] = $plan;
            return inertia('SalesPlanCompletion/CompletionStep2', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Display the third step of the sales plan completion form.
     *
     * @param \App\Models\Plan $plan The sales plan to complete.
     * @return \Inertia\Response
     */
    public function fillStep3(Plan $plan)
    {
        try {
            $data['plan'] = $plan;
            return inertia('SalesPlanCompletion/CompletionStep3', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Display the fourth step of the sales plan completion form.
     *
     * @param \App\Models\Plan $plan The sales plan to complete.
     * @return \Inertia\Response
     */
    public function fillStep4(Plan $plan)
    {
        try {
            $data['plan'] = $plan;
            return inertia('SalesPlanCompletion/CompletionStep4', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Save the data from the first step of the sales plan completion form.
     *
     * @param \Illuminate\Http\Request $request The HTTP request object.
     * @param \App\Models\Plan $plan The sales plan to complete.
     * @return \Illuminate\Http\RedirectResponse
     */
    public function updateStep1(Request $request, Plan $plan)
    {
        try {
            $data = $request->validate([
                // Validation rules here...
            ]);

            $plan->update($data);
            $plan->save();

            return redirect()->route('plans.completion.fill.step2', $plan);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Save the data from the second step of the sales plan completion form.
     *
     * @param \Illuminate\Http\Request $request The HTTP request object.
     * @param \App\Models\Plan $plan The sales plan to complete.
     * @return \Illuminate\Http\RedirectResponse
     */
    public function updateStep2(Request $request, Plan $plan)
    {
        try {
            $data = $request->validate([
                // Validation rules here...
            ]);

            $plan->update($data);
            $plan->save();

            return redirect()->route('plans.completion.fill.step3', $plan);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Save the data from the third step of the sales plan completion form.
     *
     * @param \Illuminate\Http\Request $request The HTTP request object.
     * @param \App\Models\Plan $plan The sales plan to complete.
     * @return \Illuminate\Http\RedirectResponse
     */
    public function updateStep3(Request $request, Plan $plan)
    {
        try {
            $data = $request->validate([
                // Validation rules here...
            ]);

            $plan->update($data);
            $plan->save();

            return redirect()->route('plans.completion.fill.step4', $plan);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Save the data from the fourth step of the sales plan completion form.
     *
     * @param \Illuminate\Http\Request $request The HTTP request object.
     * @param \App\Models\Plan $plan The sales plan to complete.
     * @return \Illuminate\Http\RedirectResponse
     */
    public function updateStep4(Request $request, Plan $plan)
    {
        try {
            $data = $request->validate([
                // Validation rules here...
            ]);

            $plan->update($data);
            $plan->save();

            return redirect()->route('plans.completion.fill.step4', $plan);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }  

}