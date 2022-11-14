<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\SalesPlanController;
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

    Route::resource('teams', TeamController::class)->parameter('teams', 'member');

    Route::group(['prefix' => 'teams', 'as' => 'teams.', 'middleware' => ['can:view,member']], function () {
        Route::get('{member}/dashboard', [MemberController::class, 'dashboard'])->name('member.dashboard');
        // Route::get('{member}/sales-plan', [MemberController::class, 'salesPlan'])->name('member.sales_plan');
        // Route::get('{member}/performance', [MemberController::class, 'performance'])->name('member.performance');
        // Route::get('{member}/team', [MemberController::class, 'team'])->name('member.team');
    });

    Route::resource('sales-templates', SalesTemplateController::class);
    Route::resource('sales-plans', SalesPlanController::class);
    Route::resource('tenants', TenantController::class);

    Route::resource('sales-templates', SalesTemplateController::class);
});

// require __DIR__.'/auth.php';
