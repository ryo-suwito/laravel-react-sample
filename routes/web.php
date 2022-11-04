<?php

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

Route::get('login', 'AuthController@login')->name('login');
Route::get('sso/login', 'AuthController@loginBySSO')->name('sso.login');
Route::get('sso/authenticated', 'AuthController@authenticatedBySSO')->name('sso.authenticated');
Route::get('logout', 'AuthController@logout')->name('logout');

Route::group(['middleware' => 'auth'], function () {
    Route::get('/', 'DashboardController@index')->name('dashboard.index');

    Route::group(['prefix' => 'teams', 'as' => 'teams.'], function () {
        Route::get('/', 'TeamController@index')->name('index');
        Route::get('/listing', 'TeamController@listing')->name('listing');
        Route::get('member/add', 'TeamController@addMember')->name('member.add');
        Route::post('member', 'TeamController@saveMember')->name('member.save');
        Route::get('member/{member}', 'TeamController@memberOverview')->name('member.overview');
    });
});

// require __DIR__.'/auth.php';
