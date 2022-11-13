<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\SalesPlanController;
use App\Http\Controllers\SalesPlanUserController;
use App\Http\Controllers\SalesPlanUserObjectiveController;
use App\Http\Controllers\SalesPlanUserTargetController;
use App\Http\Controllers\SalesTemplateController;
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
        // Route::get('{member}/sales-plan', [MemberController::class, 'salesPlan'])->name('member.sales_plan');
        // Route::get('{member}/performance', [MemberController::class, 'performance'])->name('member.performance');
        // Route::get('{member}/team', [MemberController::class, 'team'])->name('member.team');
    });
    Route::resource('teams', TeamController::class)->parameter('teams', 'member');

    Route::resource('templates', SalesTemplateController::class)->parameter('templates', 'sales-template');
    Route::resource('plans', SalesPlanController::class)->parameter('plans', 'sales-plan');
    // https://laravel.com/docs/9.x/controllers#restful-nested-resources
    Route::resource('plans.users', SalesPlanUserController::class);
    Route::resource('plans.users.targets', SalesPlanUserTargetController::class);
    Route::resource('plans.users.objectives', SalesPlanUserObjectiveController::class);
});

// require __DIR__.'/auth.php';
