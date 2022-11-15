<?php

use App\Models\Template;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseHas;
use function Pest\Laravel\delete;
use function Pest\Laravel\get;
use function Pest\Laravel\post;
use function Pest\Laravel\put;

test('Sales director can create/update/delete sales template.', function () {
    actingAs(createSalesDirector());
    get(route('templates.create'))->assertOk();

    $payload = [
        'name' => 'New Sales Plan Template',
    ];

    post(route('templates.store', $payload))->assertCreated();

    assertDatabaseHas('templates', $payload);

    $payload = [
        'name' => 'Updated Sales Plan Template',
    ];

    $Template = Template::first();
    get(route('templates.edit', $Template))->assertOk();
    put(route('templates.update', $Template), $payload)->assertOk();

    get(route('templates.index'))->assertOk();

    delete(route('templates.destroy', $Template))->assertOk();
});

test('Staff can create/update/delete sales template.', function () {
    actingAs(createStaff());
    get(route('templates.create'))->assertOk();

    $payload = [
        'name' => 'New Sales Plan Template',
    ];

    post(route('templates.store', $payload))->assertCreated();

    assertDatabaseHas('templates', $payload);

    $payload = [
        'name' => 'Updated Sales Plan Template',
    ];

    $Template = Template::first();
    get(route('templates.edit', $Template))->assertOk();
    put(route('templates.update', $Template), $payload)->assertOk();

    get(route('templates.index'))->assertOk();

    delete(route('templates.destroy', $Template))->assertOk();
});
