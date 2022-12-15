<?php

use App\Enums\PlanStatus;
use App\Enums\PlanType;
use App\Enums\ReviewCycle;
use App\Models\Plan;
use App\Models\Template;
use Inertia\Testing\AssertableInertia;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseHas;
use function Pest\Laravel\delete;
use function Pest\Laravel\get;
use function Pest\Laravel\post;
use function Pest\Laravel\put;

test('Staff or sales director can manage sales plan.', function ($user) {
    actingAs($user);

    // create
    get(route('plans.create'))->assertOk();
    $payload = [
        'name' => 'Sales Plan 2022',
        'template' => Template::factory()->create()->id,
        'review_cycle' => ReviewCycle::QUARTERLY->value,
        'start_date' => today()->toDateTimeString(),
        'end_date' => today()->addYear()->toDateTimeString(),
        'due_date' => today()->addYear()->toDateTimeString(),
        'plan_type' => PlanType::BOTTOM_UP->value,
        'status' => PlanStatus::ACTIVE->value,
    ];

    post(route('plans.store'), $payload)->assertCreated();

    get(route('plans.index'))->assertOk();


    $Plan = Plan::first();

    get(route('plans.show', $Plan))->assertOk();

    get(route('plans.edit', $Plan))->assertOk();

    $payload = [
        'name' => 'Sales Plan 2022 Updated',
    ];

    put(route('plans.update', $Plan), $payload)->assertOk();

    // Updating review cycle on step 2
    $payload = [
        'review_cycle' => ReviewCycle::MONTHLY->value,
    ];
    put(route('plans.create.step2.save', $Plan), $payload)->assertRedirect(route('plans.create.review', $Plan));

    // Updating plan status on review step :: Case published
    $payload = [
        'status' => PlanStatus::PUBLISH->value,
    ];
    put(route('plans.create.review.save', $Plan), $payload)->assertRedirect(route('plans.create.success', $Plan));

    // Updating plan status on review step :: Case draft
    $payload = [
        'status' => PlanStatus::DRAFT->value,
    ];
    put(route('plans.create.review.save', $Plan), $payload)->assertRedirect(route('plans.index'));

    assertDatabaseHas('plans', $payload);

    delete(route('plans.destroy', $Plan))->assertOk();
})->with([
    fn () => createSalesDirector(),
    fn () => createStaff(),
]);

test('Sales manager or sales rep cannot manage sales plan but view only.', function ($user) {
    actingAs($user);

    // create
    get(route('plans.create'))->assertForbidden();
    $payload = [
        'name' => 'Sales Plan 2022',
        'template' => Template::factory()->create()->id,
        'review_cycle' => ReviewCycle::QUARTERLY->value,
        'start_date' => today()->toDateTimeString(),
        'end_date' => today()->addYear()->toDateTimeString(),
        'due_date' => today()->addYear()->toDateTimeString(),
        'plan_type' => PlanType::BOTTOM_UP->value,
        'status' => PlanStatus::DRAFT->value,
    ];

    post(route('plans.store'), $payload)->assertForbidden();

    get(route('plans.index'))->assertForbidden();

    $Plan = createPlanWithUser($user);
    get(route('plans.show', $Plan))->assertOk();
    get(route('plans.edit', $Plan))->assertForbidden();

    $payload = [
        'name' => 'Sales Plan 2022 Updated',
    ];

    put(route('plans.update', $Plan), $payload)->assertForbidden();

    delete(route('plans.destroy', $Plan))->assertForbidden();
})->with([
    fn () => createSalesManager(),
    fn () => createSalesRep(),
]);

// test('Sales Rep complete sales plan.', function () {
// });
