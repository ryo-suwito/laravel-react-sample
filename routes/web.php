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
Route::get('/', function() {
  if ($user = auth()->user()) {
    dump($user);
    return 'logged in <a href="/logout">logout</a>';
    // return redirect()->route('dashboard');
  }
  return '<a href="/login">Login</a>';
})->name('home');

Route::get('login', 'AuthController@login')->name('login');
Route::get('authenticated', 'AuthController@authenticated')->name('authenticated');
Route::get('logout', 'AuthController@logout')->name('logout');

Route::get('dashboard', 'DashboardController@index')->name('dashboard.index');
Route::get('teams', 'TeamController@index')->name('teams.index');

// require __DIR__.'/auth.php';
