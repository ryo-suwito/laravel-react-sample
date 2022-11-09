<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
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

    Route::group(['prefix' => 'teams', 'as' => 'teams.', 'middleware' => ['can:access-teams']], function () {
        Route::get('/', [TeamController::class, 'index'])->name('index');
        Route::get('/listing', [TeamController::class, 'listing'])->name('listing');
        Route::get('member/add', [TeamController::class, 'addMember'])->name('member.add');
        Route::post('member', [TeamController::class, 'storeMember'])->name('member.store');
        Route::delete('member/{member}', [TeamController::class, 'destroy'])->name('member.destroy');
        Route::get('member/{member}', [TeamController::class, 'memberOverview'])->can('view', 'member')->name('member.overview');
        Route::get('member/{member}/dashboard', [TeamController::class, 'memberDashboard'])->can('view', 'member')->name('member.dashboard');
        Route::get('member/{member}/sales-plan', [TeamController::class, 'memberSalesPlan'])->can('view', 'member')->name('member.sales_plan');
        Route::get('member/{member}/performance', [TeamController::class, 'memberPerformance'])->can('view', 'member')->name('member.performance');
        Route::get('member/{member}/team', [TeamController::class, 'memberTeam'])->can('view', 'member')->name('member.team');
        Route::get('member/{member}/edit', [TeamController::class, 'editMember'])->can('view', 'member')->name('member.edit');
        Route::put('member/{member}', [TeamController::class, 'updateMember'])->can('view', 'member')->name('member.update');
    });

    Route::resource('tenants', TenantController::class);
});

// require __DIR__.'/auth.php';
