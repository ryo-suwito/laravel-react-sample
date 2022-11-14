<?php

use App\Models\SalesPlan;
use App\Models\SalesPlanObjective;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseCount;

test('User can have one or more objectives.', function () {
    $salesRep = createSalesRep();

    actingAs($salesRep);

    SalesPlanObjective::factory()->for($salesRep)->for(SalesPlan::factory())->count(2)->create();

    assertDatabaseCount('sales_plan_objectives', 2);
});
