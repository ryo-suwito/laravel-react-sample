<?php

use App\Models\SalesPlan;
use App\Models\SalesPlanObjective;
use function Pest\Laravel\assertDatabaseCount;

test('User can have one or more objectives.', function () {
    $salesRep = actingAsSalesRep();

    SalesPlanObjective::factory()->for($salesRep)->for(SalesPlan::factory())->count(2)->create();

    assertDatabaseCount('sales_plan_objectives', 2);
});
