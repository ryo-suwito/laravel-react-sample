<?php

use App\Models\Objective;
use App\Models\PlanUser;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseCount;

test('User can have one or more objectives.', function () {
    $salesRep = createSalesRep();

    actingAs($salesRep);

    $PlanUser = PlanUser::factory()->state(['user_id' => $salesRep->id])->create();

    Objective::factory()->state(['plan_user_id' => $PlanUser->id])->count(2)->create();

    assertDatabaseCount('objectives', 2);

    expect($salesRep->objectives)->toHaveCount(2);
});
