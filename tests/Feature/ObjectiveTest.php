<?php

use App\Models\Objective;
use App\Models\SalesPlanUser;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseCount;

test('User can have one or more objectives.', function () {
    $salesRep = createSalesRep();

    actingAs($salesRep);

    $salesPlanUser = SalesPlanUser::factory()->state(['user_id' => $salesRep->id])->create();

    Objective::factory()->state(['sales_plan_user_id' => $salesPlanUser->id])->count(2)->create();

    assertDatabaseCount('objectives', 2);

    expect($salesRep->objectives)->toHaveCount(2);
});
