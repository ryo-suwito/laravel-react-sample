<?php

use App\Models\Role;
use App\Models\User;

test('user has roles', function () {
    $salesManagerRole = Role::factory()->create(['name' => 'Sales Manager']);
    // Sales Managers
    User::factory()
        ->count(10)
        ->hasAttached($salesManagerRole)
        ->create();

    dd(User::with('roles')->get());
})->only();
