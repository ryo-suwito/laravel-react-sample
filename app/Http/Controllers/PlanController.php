<?php

namespace App\Http\Controllers;

use App\Enums\PlanStatus;
use App\Enums\PlanType;
use App\Enums\ReviewCycle;
use App\Events\SalesPlanPublished;
use App\Http\Requests\StorePlanRequest;
use App\Http\Requests\UpdatePlanRequest;
use App\Http\Resources\SalesPlanResource;
use App\Models\Plan;
use App\Models\Template;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Enum;


class PlanController extends Controller
{
    const DEFAULT_REVIEW_CYCLE = ReviewCycle::QUARTERLY;
    const DEFAULT_PLAN_TYPE = PlanType::BOTTOM_UP;
    const DEFAULT_PLAN_STATUS = PlanStatus::DRAFT;

    public function __construct()
    {
        $this->authorizeResource(Plan::class);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {

        try {
            $sales_plan = Plan::whereStatus(PlanStatus::ACTIVE)->first();

            $active = (new SalesPlanResource($sales_plan))->toArray($request);
            $active['steps'] = [
                // color = background if completed, else default gray
                ['name' => 'Sales Reps for review', 'completed' => true, 'color' => 'blue'],
                ['name' => 'Sales Manager prepare for review', 'completed' => true, 'color' => 'teal'],
                ['name' => 'Submit performance assessment', 'completed' => false, 'color' => 'sky'],
            ];
            $active['total_target'] = '$000,000';
            $active['primary_segments'] = [
                ['name' => 'Building', 'value' => '$55,000', 'color' => 'blue'],
                ['name' => 'Industry', 'value' => '$25,000', 'color' => 'pink'],
                ['name' => 'Automotive', 'value' => '$20,000', 'color' => 'sky'],
            ];

            $data['active'] = $active;

            return inertia('SalesPlan/Index', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    public function historic(Request $request)
    {
        try {
            $historic_plans = SalesPlanResource::collection(Plan::whereNotNull('completed_on')->get());
            $data['historic_plans'] = $historic_plans;

            return inertia('SalesPlan/HistoricPlans', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Add plan - Step 0 (Select Template)
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        try {
            $data['step'] = 'step0';
            // $data['review_cycles'] = ReviewCycle::cases();
            $data['templates'] = Template::select('id', 'name')->get();

            return inertia('SalesPlan/SalesPlanAdd', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Add plan - Step 1 (Sales Plan Configuration)
     */
    public function createStep1(?Plan $plan = null)
    {
        try {
            $data['step'] = 'step1';
            $data['plan_types'] = PlanType::getSelectOptions();

            // can be used to prepopulate sales plan details if applies (saved from step0)
            $selected_template = session()->get('selected_template');
            $data['data'] = [
                'id' => $plan?->id ?? null,
                'template_id' => $plan?->template_id ?? $selected_template,
                'review_cycle' => $plan?->review_cycle ?? self::DEFAULT_REVIEW_CYCLE,
                'name' => $plan?->name,
                'plan_type' => $plan?->plan_type ?? self::DEFAULT_PLAN_TYPE,
                'due_date' => $plan?->due_date?->format('Y-m-d'),
                'start_date' => $plan?->start_date?->format('Y-m-d'),
                'end_date' => $plan?->end_date?->format('Y-m-d'),
                'status' => $plan?->status ?? self::DEFAULT_PLAN_STATUS,
            ];

            return inertia('SalesPlan/SalesPlanAdd', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error' . config('system-text.error'));
        }
    }

    /**
     * Add plan - Step 2 (Sales Plan Template Configuration)
     */
    public function createStep2(Plan $plan)
    {
        try {
            $data['step'] = 'step2';
            $data['data'] = [
                'id' => $plan->id,
                'review_cycle' => $plan->review_cycle,
            ];
            $data['review_cycles'] = ReviewCycle::getSelectOptions();

            return inertia('SalesPlan/SalesPlanAdd', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Add plan - Step 3 (Review)
     */
    public function createReview(Request $request, Plan $plan)
    {
        try {
            $data['step'] = 'review';
            $plan->load('template', 'template.primarySegments', 'template.secondarySegments');
            $data['plan'] = (new SalesPlanResource($plan))->toArray($request);
            $data['plan']['plan_type_label'] = $plan->plan_type->label();
            $data['plan']['status_label'] = ucfirst($plan->status->value ?? '');
            $data['plan']['template'] = [
                'id' => $plan->template->id,
                'name' => $plan->template->name,
                'energy' => $plan->template->energy,
                'competence' => $plan->template->competence,
                'primary_segments' => $plan->template->primarySegments->map(fn ($row) => $row->name),
                'secondary_segments' => $plan->template->secondarySegments->map(fn ($row) => $row->name),
            ];

            return inertia('SalesPlan/SalesPlanAdd', $data);
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Add plan - Step 4 (Success)
     */
    public function createSuccess(Request $request, Plan $plan)
    {
        try {
            $data['step'] = 'success';
            $data['plan'] = (new SalesPlanResource($plan))->toArray($request, 'm/d/Y');
            $data['plan']['plan_type_label'] = $plan->plan_type->label();

            return inertia('SalesPlan/SalesPlanAdd', $data)->with('success', config('system-text.success'));
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    public function updateStep0Template(Request $request)
    {
        $request->validate([
            'template_id' => 'required|exists:templates,id'
        ]);

        try {
            session()->put('selected_template', $request->template_id);
            return redirect()->route('plans.create.step1')->with('success', config('system-text.success'));
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    public function updateStep2ReviewCycle(Request $request, Plan $plan)
    {
        $data = $request->validate([
            'review_cycle' => ['required', new Enum(ReviewCycle::class)]
        ]);

        try {
            $plan->review_cycle = $data['review_cycle'];
            $plan->save();
            return redirect()->route('plans.create.review', $plan)->with('success', config('system-text.success'));
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    public function updateReviewStatus(Request $request, Plan $plan)
    {
        $data = $request->validate([
            'status' => ['required', new Enum(PlanStatus::class)]
        ]);

        try {
            if ($data['status'] == PlanStatus::PUBLISH->value) {
                $plan->status = $data['status'];
                $plan->published_at = now();
                $plan->published_by = auth()->user()->id;
                $plan->save();

                // Release 1.4
                // event(new SalesPlanPublished($plan));

                return redirect()->route('plans.create.success', $plan);
            } elseif ($data['status'] == PlanStatus::DRAFT->value) {
                $plan->status = $data['status'];
                $plan->published_at = null;
                $plan->published_by = null;
                $plan->save();
            }
            return redirect()->route('plans.index')->with('success', config('system-text.success'));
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
            //When integrated with frontend this data is not available during creation step
            //but data is provided on unit test
            if (!isset($data['review_cycle'])) {
                $data['review_cycle'] =  self::DEFAULT_REVIEW_CYCLE;
            }
            if (!isset($data['status'])) {
                $data['status'] = self::DEFAULT_PLAN_STATUS;
            }
            $data['template_id'] = $data['template'];
            unset($data['template']);
            $plan = Plan::create([
                ...$data,
                'tenant_id' => getTenantId()
            ]);
            return redirect()->route('plans.create.step2', $plan)->with('message', __('sales_plan.sales_plan_created'));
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
            return back()->with('success', config('system-text.success'));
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
            return back()->with('success', config('system-text.success'));
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }
}
