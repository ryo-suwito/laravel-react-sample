<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\PlanController;
use App\Http\Controllers\PlanUserController;
use App\Http\Controllers\PlanUserObjectiveController;
use App\Http\Controllers\PlanUserTargetController;
use App\Http\Controllers\SalesPlanCompletionController;
use App\Http\Controllers\TemplateController;
use App\Http\Controllers\TeamController;
use App\Http\Controllers\TenantController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('testing', function () {
    $dd = \App\Models\Plan::find(1);
    dd($dd->plan_type);
});

Route::get('login', [AuthController::class, 'login'])->name('login');
Route::get('sso/login', [AuthController::class, 'loginBySSO'])->name('sso.login');
Route::get('sso/authenticated', [AuthController::class, 'authenticatedBySSO'])->name('sso.authenticated');
Route::get('logout', [AuthController::class, 'logout'])->name('logout');

Route::group(['middleware' => 'auth'], function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard.index');
    Route::resource('tenants', TenantController::class);

    // https://laravel.com/docs/9.x/controllers#restful-supplementing-resource-controllers
    Route::group(['prefix' => 'teams', 'as' => 'teams.', 'middleware' => ['can:view,member']], function () {
        Route::get('{member}/dashboard', [MemberController::class, 'dashboard'])->name('member.dashboard');
        // Route::get('{member}/plan', [MemberController::class, 'Plan'])->name('member.plan');
        // Route::get('{member}/performance', [MemberController::class, 'performance'])->name('member.performance');
        // Route::get('{member}/team', [MemberController::class, 'team'])->name('member.team');
    });
    Route::resource('teams', TeamController::class)->parameter('teams', 'member');

    Route::group(['prefix' => 'templates', 'as' => 'templates.'], function () {
        Route::group(['prefix' => 'create', 'as' => 'create.', 'middleware' => ['can:create,App\Models\Template']], function () {
            Route::get('intro2', [TemplateController::class, 'createIntro2'])->name('intro2');
            Route::get('step0/{template?}', [TemplateController::class, 'createStep0'])->name('step0');
            Route::get('step1/{template}', [TemplateController::class, 'createStep1'])->name('step1');
            Route::get('step2/{template}', [TemplateController::class, 'createStep2'])->name('step2');
            Route::get('step3/{template}', [TemplateController::class, 'createStep3'])->name('step3');
            Route::get('review/{template}', [TemplateController::class, 'createReview'])->name('review');
            Route::get('success/{template}', [TemplateController::class, 'createSuccess'])->name('success');

            Route::put('step0/{template}/save', [TemplateController::class, 'updateStep0Name'])->name('step0.save');
            Route::put('step1/{template}/save', [TemplateController::class, 'updateStep1Segmentation'])->name('step1.save');
            Route::put('step2/{template}/save', [TemplateController::class, 'updateStep2Competence'])->name('step2.save');
            Route::put('step3/{template}/save', [TemplateController::class, 'updateStep3Energy'])->name('step3.save');
        });
    });

    Route::group(['prefix' => 'plans', 'as' => 'plans.'], function () {
        Route::get('historic', [PlanController::class, 'historic'])->name('historic');
        Route::group(['prefix' => 'create', 'as' => 'create.'], function () {
            Route::get('step1/{plan?}', [PlanController::class, 'createStep1'])->name('step1');
            Route::get('step2/{plan}', [PlanController::class, 'createStep2'])->name('step2');
            Route::get('review/{plan}', [PlanController::class, 'createReview'])->name('review');
            Route::get('success/{plan}', [PlanController::class, 'createSuccess'])->name('success');

            Route::post('step0/save', [PlanController::class, 'updateStep0Template'])->name('step0.save');
            Route::put('step2/{plan}/save', [PlanController::class, 'updateStep2ReviewCycle'])->name('step2.save');
            Route::put('review/{plan}/save', [PlanController::class, 'updateReviewStatus'])->name('review.save');
        });

        // TODO: Joseph to review the route and the flow of filling sales plan.
        Route::get('fill/{plan}', [PlanController::class, 'fill'])->name('fill');

        Route::group(['prefix' => '{plan}/completion', 'as' => 'plans.completion.'], function() {
            Route::get('/', [SalesPlanCompletionController::class, 'index'])->name('index'); // entrypoint
            Route::get('step1', [SalesPlanCompletionController::class, 'fillStep1'])->name('fill.step1');
            Route::get('step2', [SalesPlanCompletionController::class, 'fillStep2'])->name('fill.step2');
            Route::get('step3', [SalesPlanCompletionController::class, 'fillStep3'])->name('fill.step3');
            Route::get('step4', [SalesPlanCompletionController::class, 'fillStep4'])->name('fill.step4');
            
            Route::get('objectives', [SalesPlanCompletionController::class, 'getObjectives '])->name('objectives');
            Route::post('objectives', [SalesPlanCompletionController::class, 'storeObjectives '])->name('objective.store');
            Route::put('objectives/{objective}', [SalesPlanCompletionController::class, 'updateObjective  '])->name('objective.save');
            Route::delete('objectives/{objective}', [SalesPlanCompletionController::class, 'deleteObjectives '])->name('objective.delete');

            Route::put('step1/save', [SalesPlanCompletionController::class, 'saveStep1'])->name('fill.step1.save');
            Route::put('step2/save', [SalesPlanCompletionController::class, 'saveStep2'])->name('fill.step2.save');
            Route::put('step3/save', [SalesPlanCompletionController::class, 'saveStep3'])->name('fill.step3.save');
            Route::put('step4/save', [SalesPlanCompletionController::class, 'saveStep4'])->name('fill.step4.save');

        });
    });

    Route::resource('templates', TemplateController::class)->parameter('templates', 'template');
    Route::resource('plans', PlanController::class)->parameter('plans', 'plan');
    // https://laravel.com/docs/9.x/controllers#restful-nested-resources
    Route::resource('plans.users', PlanUserController::class);
    Route::resource('plans.users.targets', PlanUserTargetController::class);
    Route::resource('plans.users.objectives', PlanUserObjectiveController::class);
});

// require __DIR__.'/auth.php';
