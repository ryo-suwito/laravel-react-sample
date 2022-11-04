<?php

use App\Models\Role;
use App\Models\User;
use function Pest\Laravel\assertDatabaseCount;
use function Pest\Laravel\assertDatabaseHas;

test('user has attached role', function () {
    $salesManagerRole = Role::factory()->create(['name' => 'Sales Manager']);
    // Sales Managers
    User::factory()
        ->count(10)
        ->hasAttached($salesManagerRole)
        ->create();

    assertDatabaseCount('users', 10);
    assertDatabaseCount('roles', 1);
    assertDatabaseHas('roles', ['name' => 'Sales Manager']);
});
