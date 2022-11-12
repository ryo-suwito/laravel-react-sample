<?php

use App\Enums\ReviewCycle;
use App\Enums\SalesPlanStatus;
use App\Enums\SalesPlanType;
use App\Models\SalesPlan;
use App\Models\SalesTemplate;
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
    get(route('sales-plans.create'))->assertOk();
    $payload = [
        'name' => 'Sales Plan 2022',
        'sales_template' => SalesTemplate::factory()->create()->id,
        'review_cycle' => ReviewCycle::QUARTERLY->value,
        'start_date' => today()->toDateTimeString(),
        'end_date' => today()->addYear()->toDateTimeString(),
        'due_date' => today()->addYear()->toDateTimeString(),
        'plan_type' => SalesPlanType::BOTTOM_UP->value,
        'status' => SalesPlanStatus::DRAFT->value,
    ];

    post(route('sales-plans.store'), $payload)->assertCreated();

    get(route('sales-plans.index'))
        ->assertInertia(
            fn (AssertableInertia $page) => $page->component('SalesPlan/Index')
                ->hasAll(['active', 'historic_plans', 'to_be_completed'])

        );

    $salesPlan = SalesPlan::first();

    get(route('sales-plans.show', $salesPlan))->assertOk();

    get(route('sales-plans.edit', $salesPlan))->assertOk();

    $payload = [
        'name' => 'Sales Plan 2022 Updated',
    ];

    put(route('sales-plans.update', $salesPlan), $payload)->assertOk();

    assertDatabaseHas('sales_plans', $payload);

    delete(route('sales-plans.destroy', $salesPlan))->assertOk();
})->with([
    fn () => createSalesDirector(),
    fn () => createStaff(),
]);

test('Sales manager or sales rep cannot manage sales plan but view only.', function ($user) {
    actingAs($user);

    // create
    get(route('sales-plans.create'))->assertForbidden();
    $payload = [
        'name' => 'Sales Plan 2022',
        'sales_template' => SalesTemplate::factory()->create()->id,
        'review_cycle' => ReviewCycle::QUARTERLY->value,
        'start_date' => today()->toDateTimeString(),
        'end_date' => today()->addYear()->toDateTimeString(),
        'due_date' => today()->addYear()->toDateTimeString(),
        'plan_type' => SalesPlanType::BOTTOM_UP->value,
        'status' => SalesPlanStatus::DRAFT->value,
    ];

    post(route('sales-plans.store'), $payload)->assertForbidden();

    get(route('sales-plans.index'))->assertForbidden();

    $salesPlan = createSalesPlanWithUser($user);
    get(route('sales-plans.show', $salesPlan))->assertOk();
    get(route('sales-plans.edit', $salesPlan))->assertForbidden();

    $payload = [
        'name' => 'Sales Plan 2022 Updated',
    ];

    put(route('sales-plans.update', $salesPlan), $payload)->assertForbidden();

    delete(route('sales-plans.destroy', $salesPlan))->assertForbidden();
})->with([
    fn () => createSalesManager(),
    fn () => createSalesRep(),
]);
