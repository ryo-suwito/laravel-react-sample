<?php

use App\Models\Role;
use App\Models\User;
use function Pest\Laravel\assertDatabaseCount;

test('user has attached role', function () {
    $salesManagerRole = Role::firstWhere(['name' => 'Sales Manager']);
    // Sales Managers
    User::factory()
        ->count(10)
        ->hasAttached($salesManagerRole)
        ->create();

    assertDatabaseCount('users', 10);
});
