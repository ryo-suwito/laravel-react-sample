<?php

use App\Models\Role;
use App\Models\SalesPlan;
use App\Models\SalesPlanUser;
use App\Models\User;
use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;

/*
|--------------------------------------------------------------------------
| Test Case
|--------------------------------------------------------------------------
|
| The closure you provide to your test functions is always bound to a specific PHPUnit test
| case class. By default, that class is "PHPUnit\Framework\TestCase". Of course, you may
| need to change it using the "uses()" function to bind a different classes or traits.
|
*/

uses(Tests\TestCase::class, LazilyRefreshDatabase::class)->in('Feature');

/*
|--------------------------------------------------------------------------
| Expectations
|--------------------------------------------------------------------------
|
| When you're writing tests, you often need to check that values meet certain conditions. The
| "expect()" function gives you access to a set of "expectations" methods that you can use
| to assert different things. Of course, you may extend the Expectation API at any time.
|
*/

expect()->extend('toBeOne', function () {
    return $this->toBe(1);
});

/*
|--------------------------------------------------------------------------
| Functions
|--------------------------------------------------------------------------
|
| While Pest is very powerful out-of-the-box, you may have some testing code specific to your
| project that you don't want to repeat in every file. Here you can also expose helpers as
| global functions to help you to reduce the number of lines of code in your test files.
|
*/
function createSalesDirector(): User|Authenticatable
{
    $salesDirectorRole = Role::whereName(Role::SALES_DIRECTOR)->first();

    return User::factory()->hasAttached($salesDirectorRole)->create();
}

function createSalesManager($boss = null): User|Authenticatable
{
    $salesManagerRole = Role::whereName(Role::SALES_MANAGER)->first();

    $user = User::factory()->hasAttached($salesManagerRole);

    if ($boss) {
        $user = $user->for($boss, 'parent')->state(['tenant_id' => $boss->tenant_id]);
    }

    return $user->create();
}

function createSalesRep($boss = null): User|Authenticatable
{
    $salesRepRole = Role::whereName(Role::SALES_REP)->first();

    $user = User::factory()->hasAttached($salesRepRole);
    if ($boss) {
        $user = $user->for($boss, 'parent')->state(['tenant_id' => $boss->tenant_id]);
    }

    return $user->create();
}

function createStaff($actingAs = true): User|Authenticatable
{
    $staffRole = Role::whereName(Role::STAFF)->first();
    $staff = User::factory()->hasAttached($staffRole)->create();
    if ($actingAs) {
        test()->actingAs($staff);
    }

    return $staff;
}

function createSalesPlanForTemplate($template)
{
    return SalesPlan::factory()->for($template)->create();
}

function createSalesPlanWithUser($model)
{
    $salesPlan = SalesPlan::factory()->state(['tenant_id' => $model->tenant_id])->create();

    SalesPlanUser::factory()->for($model)->for($salesPlan)->create();

    return $salesPlan;
}
