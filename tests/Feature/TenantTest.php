<?php

use App\Models\Tenant;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseCount;
use function Pest\Laravel\assertDatabaseHas;
use function Pest\Laravel\delete;
use function Pest\Laravel\get;
use function Pest\Laravel\post;
use function Pest\Laravel\put;

test('Tenant has name.', function () {
    $name = 'Banana Pte Ltd';
    Tenant::factory()->create(['name' => $name]);

    assertDatabaseCount('tenants', 1);
    assertDatabaseHas('tenants', ['name' => $name]);
});

test('Staff can list,view,create,update,delete tenant', function () {
    actingAs(createStaff());

    $name = 'Banana Pte Ltd';
    get(route('tenants.index'))->assertOk();
    get(route('tenants.create'))->assertOk();
    post(route('tenants.store'), ['name' => $name])->assertOk();

    $tenant = Tenant::first();
    get(route('tenants.edit', $tenant))->assertOk();
    get(route('tenants.show', $tenant))->assertOk();
    put(route('tenants.update', $tenant), ['name' => 'Apple'])->assertOk();

    delete(route('tenants.destroy', $tenant))->assertOk();
});
