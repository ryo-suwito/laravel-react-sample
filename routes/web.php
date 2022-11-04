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

Route::group(['middleware' => 'auth'], function() {
  Route::get('/', 'DashboardController@index')->name('dashboard.index');
  Route::get('teams', 'TeamController@index')->name('teams.index');
});

// require __DIR__.'/auth.php';
