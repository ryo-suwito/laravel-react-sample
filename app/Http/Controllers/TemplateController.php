<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTemplateRequest;
use App\Http\Requests\UpdateTemplateRequest;
use App\Models\Segment;
use App\Models\Template;
use Illuminate\Http\Request;

class TemplateController extends Controller
{
    /**
     * Create the controller instance.
     *
     * @return void
     */
    public function __construct()
    {
        $this->authorizeResource(Template::class);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        try {
            $templates = Template::select('id', 'name')->get();

            return inertia('SalesTemplate/Index', compact('templates'));
        } catch (\Throwable $th) {
            throw $th;
            report($th);
            abort(500);
        }
    }

    /**
     * Show create template wizard - Introduction 1 (Sales Planning Administration: Overview).
     *
     * @return \Illuminate\Http\Response
     */
    public function create(Request $request)
    {
        try {
            $step = 'intro1';
            $next = route('templates.create.intro2');
            $back = null;
            return inertia('SalesTemplate/TemplateAdd', compact('step', 'next', 'back'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Show create template wizard - Introduction 2 (Configuration wizard: example).
     *
     * @return \Illuminate\Http\Response
     */
    public function createIntro2()
    {
        try {
            $step = 'intro2';
            $next = route('templates.create.step0');
            $back = route('templates.create');
            return inertia('SalesTemplate/TemplateAdd', compact('step', 'next', 'back'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Show create template wizard - Get template name
     *
     * @return \Illuminate\Http\Response
     */
    public function createStep0(?Template $template = null)
    {
        try {
            $step = 'step0';
            $next = null; // will post name to store and store will redirect
            $back = null;
            return inertia('SalesTemplate/TemplateAdd', compact('step', 'next', 'back', 'template'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Show create template wizard - Segmentation wizard
     *
     * @return \Illuminate\Http\Response
     */
    public function createStep1(Template $template)
    {
        try {
            $data['step'] = 'step1';
            $data['next'] = route('templates.create.step2', $template);
            $data['back'] = route('templates.create.step0', $template);
            $data['template'] = $template;
            $data['save_url'] = route('templates.create.step1.save', $template);
            $data['primary_segments'] = array_fill(0, config('smt.segments.primary.default_entries'), '');
            $data['secondary_segments'] = array_fill(0, config('smt.segments.secondary.default_entries'), '');

            if ($template->primarySegments->count() > 0) {
                $data['primary_segments'] = $template->primarySegments->map(fn($row) => $row->name);
            }
            if ($template->secondarySegments->count() > 0) {
                $data['secondary_segments'] = $template->secondarySegments->map(fn($row) => $row->name);
            }

            return inertia('SalesTemplate/TemplateAdd', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Show create template wizard - Configuration wizard: Competence
     *
     * @return \Illuminate\Http\Response
     */
    public function createStep2(Template $template)
    {
        try {
            $step = 'step2';
            $next = route('templates.create.step3', $template);
            $back = route('templates.create.step1', $template);

            return inertia('SalesTemplate/TemplateAdd', compact('step', 'next', 'back', 'template'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Show create template wizard - Configuration wizard: Energy
     *
     * @return \Illuminate\Http\Response
     */
    public function createStep3(Template $template)
    {
        try {
            $step = 'step3';
            $next = route('templates.create.review', $template);
            $back = route('templates.create.step2', $template);
            return inertia('SalesTemplate/TemplateAdd', compact('step', 'next', 'back', 'template'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Show create template wizard - Review configuration
     *
     * @return \Illuminate\Http\Response
     */
    public function createReview(Template $template)
    {
        try {
            $data['step'] = 'review';
            $data['next'] = route('templates.create.success', $template);
            $data['back'] = route('templates.create.step3', $template);
            $data['template'] = $template;
            $data['primary_segments'] = $template->primarySegments->map(fn($row) => $row->name);
            $data['secondary_segments'] = $template->secondarySegments->map(fn($row) => $row->name);

            return inertia('SalesTemplate/TemplateAdd', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Show create template wizard - Success
     *
     * @return \Illuminate\Http\Response
     */
    public function createSuccess(Template $template)
    {
        try {
            $step = 'success';
            $next = route('templates.index');
            $back = null;
            return inertia('SalesTemplate/TemplateAdd', compact('step', 'next', 'back', 'template'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StoreTemplateRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(StoreTemplateRequest $request)
    {
        $data = $request->validated();

        try {
            $template = Template::create([
                ...$data,
                'tenant_id' => getTenantId(),
            ]);
            $template->refresh();

            return redirect()->route('templates.create.step1', $template)->with('message', 'Save template created');
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Update Step 0 - Name
     */
    public function updateStep0Name(Request $request, Template $template)
    {
        $data = $request->validate(['name' => 'required|string']);

        try {
            $template->name = $data['name'];
            $template->save();
            $template->refresh();

            return redirect()->route('templates.create.step1', $template)->with('message', 'Template updated');
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }


    /**
     * Update Step 1 - Name
     */
    public function updateStep1Segmentation(Request $request, Template $template)
    {
        $data = $request->validate([
            'primary' => 'required|array',
            'primary.*' => 'required|string',
            'secondary' => 'required|array',
            'secondary.*' => 'required|string',
        ], [
            'primary.*.required' => 'Please specify value',
            'secondary.*.required' => 'Please specify value',
        ]);


        try {
            $template->primarySegments()->delete();
            foreach ($data['primary'] as $name) {
                $template->primarySegments()->create([
                    'name' => $name,
                    'type' => Segment::PRIMARY,
                ]);
            }

            $template->secondarySegments()->delete();
            foreach ($data['secondary'] as $name) {

                $template->secondarySegments()->create([
                    'name' => $name,
                    'type' => Segment::SECONDARY,
                ]);
            }
            return redirect()->route('templates.create.step2', $template)->with('message', 'Template updated');
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Update Step 2 - Competence
     */
    public function updateStep2Competence(Request $request, Template $template)
    {
        $data = $request->validate(['competence' => 'nullable|in:0,1']);
        try {
            $template->competence = $data['competence'] ?? 0;
            $template->save();
            $template->refresh();

            return redirect()->route('templates.create.step3', $template)->with('message', 'Template updated');
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Update Step 3 - Energy
     */
    public function updateStep3Energy(Request $request, Template $template)
    {
        $data = $request->validate(['energy' => 'nullable|in:0,1']);

        try {
            $template->energy = $data['energy'] ?? 0;
            $template->save();
            $template->refresh();

            return redirect()->route('templates.create.review', $template)->with('message', 'Template updated');
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Template  $template
     * @return \Illuminate\Http\Response
     */
    public function show(Template $template)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Template  $template
     * @return \Illuminate\Http\Response
     */
    public function edit(Template $template)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateTemplateRequest  $request
     * @param  \App\Models\Template  $template
     * @return \Illuminate\Http\Response
     */
    public function update(UpdateTemplateRequest $request, Template $template)
    {
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Template  $template
     * @return \Illuminate\Http\Response
     */
    public function destroy(Template $template)
    {
        try {
            $template->delete();
            return redirect()->route('templates.index')->with('message', 'Template deleted');
        } catch (\Throwable $th) {
            report($th);
            return back()->with('error', config('system-text.error'));
        }
    }
}
