<?php

use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use function Pest\Laravel\actingAs;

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
function createSalesDirector()
{
    $salesDirectorRole = Role::whereName(Role::SALES_DIRECTOR)->first();

    return User::factory()->hasAttached($salesDirectorRole)->create();
}

function actingAsSalesDirector()
{
    $salesDirector = createSalesDirector();
    actingAs($salesDirector);

    return $salesDirector;
}

function createSalesManager($boss = null)
{
    $salesManagerRole = Role::whereName(Role::SALES_MANAGER)->first();

    $return = User::factory()->hasAttached($salesManagerRole);

    if ($boss) {
        $return = $return->for($boss, 'parent')->state(['tenant_id' => $boss->tenant_id]);
    }

    return $return->create();
}

function createSalesRep($boss = null)
{
    $salesRepRole = Role::whereName(Role::SALES_REP)->first();

    $return = User::factory()->hasAttached($salesRepRole);
    if ($boss) {
        $return = $return->for($boss, 'parent')->state(['tenant_id' => $boss->tenant_id]);
    }

    return $return->create();
}

function actingAsSalesManager()
{
    $salesManager = createSalesManager();
    actingAs($salesManager);

    return $salesManager;
}

function actingAsSalesRep()
{
    $salesRep = createSalesRep();
    actingAs($salesRep);

    return $salesRep;
}

function createStaff()
{
    $staffRole = Role::whereName(Role::STAFF)->first();

    return User::factory()->hasAttached($staffRole)->create();
}

function actingAsStaff()
{
    $staff = createStaff();

    actingAs($staff);

    return $staff;
}
