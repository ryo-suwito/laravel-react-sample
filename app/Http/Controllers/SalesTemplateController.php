<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSalesTemplateRequest;
use App\Http\Requests\UpdateSalesTemplateRequest;
use App\Models\SalesTemplate;
use Illuminate\Http\Request;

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
    public function create(Request $request)
    {
        try {
            $step = 'intro1';
            $next = route('sales-templates.create.intro2');
            $back = null;
            return inertia('SalesTemplate/SalesTemplateAdd', compact('step', 'next', 'back'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function createIntro2()
    {
        try {
            $step = 'intro2';
            $next = route('sales-templates.create.step0');
            $back = route('sales-templates.create');
            return inertia('SalesTemplate/SalesTemplateAdd', compact('step', 'next', 'back'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function createStep0(?SalesTemplate $sales_template = null)
    {
        try {
            $step = 'step0';
            $next = null; // will post name to store and store will redirect
            $back = null;
            return inertia('SalesTemplate/SalesTemplateAdd', compact('step', 'next', 'back', 'sales_template'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function createStep1(SalesTemplate $sales_template)
    {
        try {
            $step = 'step1';
            $next = route('sales-templates.create.step2', $sales_template);
            $back = route('sales-templates.create.step0', $sales_template);
            return inertia('SalesTemplate/SalesTemplateAdd', compact('step', 'next', 'back', 'sales_template'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function createStep2(SalesTemplate $sales_template)
    {
        try {
            $step = 'step2';
            $next = route('sales-templates.create.step3', $sales_template);
            $back = route('sales-templates.create.step1', $sales_template);
            return inertia('SalesTemplate/SalesTemplateAdd', compact('step', 'next', 'back', 'sales_template'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function createStep3(SalesTemplate $sales_template)
    {
        try {
            $step = 'step3';
            $next = route('sales-templates.create.review', $sales_template);
            $back = route('sales-templates.create.step2', $sales_template);
            return inertia('SalesTemplate/SalesTemplateAdd', compact('step', 'next', 'back', 'sales_template'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function createReview(SalesTemplate $sales_template)
    {
        try {
            $step = 'review';
            $next = route('sales-templates.create.success', $sales_template);
            $back = route('sales-templates.create.step3', $sales_template);
            return inertia('SalesTemplate/SalesTemplateAdd', compact('step', 'next', 'back', 'sales_template'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function createSuccess()
    {
        try {
            $step = 'intro2';
            $next = route('sales-templates.index');
            $back = null;
            return inertia('SalesTemplate/SalesTemplateAdd', compact('step', 'next', 'back', 'sales_template'));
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
            $salesTemplate = SalesTemplate::create([
                ...$data,
                'tenant_id' => getTenantId(),
            ]);
            $salesTemplate->refresh();

            return redirect()->route('sales-templates.create.step1', $salesTemplate)
                ->with('message', 'Save template created');
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Update sales template name on Create Wizard Step 0 - Get template name
     *
     * @param \Illuminate\Http\Request $request
     * @param \App\Models\SalesTemplate $salesTemplate
     * @return \Illuminate\Http\Response
     */
    public function updateStep0(Request $request, SalesTemplate $salesTemplate)
    {
        $data = $request->validate(['name' => 'required|string']);

        try {
            $salesTemplate->name = $data['name'];
            $salesTemplate->save();
            $salesTemplate->refresh();

            return redirect()->route('sales-templates.create.step1', $salesTemplate)
                ->with('message', 'Save template updated');
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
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
