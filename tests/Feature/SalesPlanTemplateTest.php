<?php

use function Pest\Laravel\assertDatabaseHas;
use function Pest\Laravel\get;
use function Pest\Laravel\post;

test('Sales director can create new sales plan template.', function () {
    actingAsSalesDirector();

    get(route('sales-plan-templates.create'))->assertOk();

    $payload = [
        'name' => 'New Sales Plan Template',
    ];

    post(route('sales-plan-templates.store', $payload))->assertCreated();

    assertDatabaseHas('sales_plan_templates', $payload);
});
