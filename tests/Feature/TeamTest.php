<?php

use App\Models\Role;
use App\Models\User;
use Database\Seeders\SalesPlanSeeder;
use Inertia\Testing\AssertableInertia;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\delete;
use function Pest\Laravel\get;
use function Pest\Laravel\getJson;
use function Pest\Laravel\post;
use function Pest\Laravel\seed;
use function PHPUnit\Framework\assertEquals;
use function PHPUnit\Framework\assertNull;

test('Sales Director can view team listing page.', function () {
    $salesDirector = createSalesDirector();
    actingAs($salesDirector);
    createSalesManager($salesDirector);
    createSalesManager($salesDirector);
    createSalesManager($salesDirector);
    $response = get(route('teams.index'));
    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component('Team/Index'));

    $response = getJson(route('teams.index'));
    $response->assertOk();
    $response->assertJsonCount(3, 'data');
});

test('Sales manager can view team listing page.', function () {
    $salesManager = createSalesManager();
    actingAs($salesManager);
    createSalesRep($salesManager);
    createSalesRep($salesManager);
    $response = get(route('teams.index'));
    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component('Team/Index'));

    $response = getJson(route('teams.index'));
    $response->assertOk();
    $response->assertJsonCount(2, 'data');
});

test('Sales Director can add a sales manager to the team.', function () {
    $salesDirector = createSalesDirector();
    actingAs($salesDirector);
    $response = get(route('teams.create'));
    $response->assertOk();
    $response->assertInertia(
        fn (AssertableInertia $page) => $page->component('Team/MemberAddEdit')
            ->has('line_managers')
            ->has('roles')
    );

    $role = Role::whereName(Role::SALES_MANAGER)->first();

    $payload = [
        'about' => 'Text...',
        'role' => $role->id,
        'first_name' => 'John',
        'last_name' => 'Doe',
        'email' => 'john.doe@example.com',
        'line_manager' => $salesDirector->id,
    ];

    $response = post(route('teams.store'), $payload);
    $response->assertRedirect();
    $johnDoe = User::firstWhere('email', 'john.doe@example.com');
    assertEquals($role->id, $johnDoe->roles->value('id'));
});

test('Sales Director can add a sales rep to the team and assign a different person as his/her line manager.', function () {
    $salesDirector = createSalesDirector();
    actingAs($salesDirector);
    $salesManager = createSalesManager($salesDirector);
    $response = get(route('teams.create'));
    $response->assertOk();
    $response->assertInertia(
        fn (AssertableInertia $page) => $page->component('Team/MemberAddEdit')
            ->has('line_managers')
            ->has('roles')
    );

    $role = Role::whereName(Role::SALES_REP)->first();
    $payload = [
        'about' => 'Text...',
        'role' => $role->id,
        'first_name' => 'John',
        'last_name' => 'Doe',
        'email' => 'john.doe@example.com',
        'line_manager' => $salesManager->id,
    ];

    $response = post(route('teams.store'), $payload);
    $response->assertRedirect();
    $johnDoe = User::firstWhere('email', 'john.doe@example.com');
    assertEquals($role->id, $johnDoe->roles->value('id'));
});

test('Sales director can view team member info.', function () {
    $boss = createSalesDirector();
    actingAs($boss);
    $manager = createSalesManager($boss);

    $response = get(route('teams.show', $manager));
    $response->assertOk();
    $response->assertInertia(
        fn (AssertableInertia $page) => $page->component('Team/MemberOverview')
            ->has('personal_info')
            ->has('recent_activity')
    );
});

test('Sales manager can view team member info.', function () {
    $boss = createSalesManager();
    actingAs($boss);
    $salesRep = createSalesRep($boss);

    $response = get(route('teams.show', $salesRep));
    $response->assertOk();
    $response->assertInertia(
        fn (AssertableInertia $page) => $page->component('Team/MemberOverview')
            ->has('personal_info')
            ->has('recent_activity')
    );
});

// Can a sales director view anyone who is not under him?
test('Sales manager cannot view member who is not under him.', function () {
    $boss = createSalesManager();
    actingAs($boss);
    $salesRep = createSalesRep();

    $response = get(route('teams.show', $salesRep));
    $response->assertForbidden();
});

test('Sales Rep do not have access to Team', function () {
    $salesRep = createSalesRep();
    actingAs($salesRep);

    get(route('teams.index'))->assertForbidden();
    get(route('teams.create'))->assertForbidden();
    get(route('teams.show', $salesRep))->assertForbidden();
});

test('Remove team member.', function () {
    $boss = createSalesDirector();
    actingAs($boss);
    $manager = createSalesManager($boss);

    expect($manager->parent_id)->ToBe($boss->id);
    $response = delete(route('teams.destroy', $manager));
    $response->assertRedirect();
    $manager->refresh();
    assertNull($manager->parent_id);
});

test('Sales manager can view team member dashboard.', function () {
    $boss = createSalesManager();
    actingAs($boss);
    $member = createSalesRep($boss);
    get(route('teams.member.dashboard', $member))->assertOk();
});

// test('Sales manager can view team member performance.', function () {
//     $boss = createSalesManager();
//     actingAs($boss);
//     $member = createSalesRep($boss);
//     get(route('teams.member.performance', $member))->assertOk();
// });

// test('Sales manager can view team member sales plan.', function () {
//     $boss = createSalesManager();
//     actingAs($boss);
//     $member = createSalesRep($boss);

//     seed(SalesPlanSeeder::class);

//     $response = get(route('teams.member.sales_plan', $member))->assertOk();
//     $response->assertInertia(
//         fn (AssertableInertia $page) => $page->component('Team/MemberSalesPlan')
//             ->hasAll(['personal', 'team'])
//     );
// })->only();

// test('Sales director can view team member team.', function () {
//     $boss = createSalesDirector();
//     actingAs($boss);
//     $member = createSalesManager($boss);
//     get(route('teams.member.team', $member))->assertOk();
// });
