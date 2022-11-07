<?php

use App\Models\Role;
use App\Models\User;
use Inertia\Testing\AssertableInertia;
use function Pest\Laravel\delete;
use function Pest\Laravel\get;
use function Pest\Laravel\post;
use function PHPUnit\Framework\assertEquals;
use function PHPUnit\Framework\assertNull;

test('Sales Director can view team listing page.', function () {
    $salesDirector = actingAsSalesDirector();
    createSalesManager($salesDirector);
    createSalesManager($salesDirector);
    createSalesManager($salesDirector);
    $response = get(route('teams.index'));
    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component('Team/Index'));

    $response = get(route('teams.listing'));
    $response->assertOk();
    $response->assertJsonCount(3, 'data');
});

test('Sales manager can view team listing page.', function () {
    $salesManager = actingAsSalesManager();
    createSalesRep($salesManager);
    createSalesRep($salesManager);
    $response = get(route('teams.index'));
    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component('Team/Index'));

    $response = get(route('teams.listing'));
    $response->assertOk();
    $response->assertJsonCount(2, 'data');
});

test('Sales Director can add a sales manager to the team.', function () {
    $salesDirector = actingAsSalesDirector();
    $response = get(route('teams.member.add'));
    $response->assertOk();
    $response->assertInertia(
        fn (AssertableInertia $page) => $page->component('Team/MemberAdd')
            ->has('lineManagers')
            ->has('roles')
    );

    $role = Role::firstWhere(['name' => 'Sales Manager']);
    $payload = [
        'about' => 'Text...',
        'role' => $role->id,
        'first_name' => 'John',
        'last_name' => 'Doe',
        'email' => 'john.doe@example.com',
        'line_manager' => $salesDirector->id,
    ];

    $response = post(route('teams.member.save'), $payload);
    $response->assertRedirect();
    $johnDoe = User::firstWhere('email', 'john.doe@example.com');
    assertEquals($role->id, $johnDoe->roles->value('id'));
});

test('Sales Director can add a sales rep to the team and assign a different person as his/her line manager.', function () {
    $salesDirector = actingAsSalesDirector();
    $salesManager = createSalesManager($salesDirector);
    $response = get(route('teams.member.add'));
    $response->assertOk();
    $response->assertInertia(
        fn (AssertableInertia $page) => $page->component('Team/MemberAdd')
            ->has('lineManagers')
            ->has('roles')
    );

    $role = Role::firstWhere(['name' => 'Sales Representative']);
    $payload = [
        'about' => 'Text...',
        'role' => $role->id,
        'first_name' => 'John',
        'last_name' => 'Doe',
        'email' => 'john.doe@example.com',
        'line_manager' => $salesManager->id,
    ];

    $response = post(route('teams.member.save'), $payload);
    $response->assertRedirect();
    $johnDoe = User::firstWhere('email', 'john.doe@example.com');
    assertEquals($role->id, $johnDoe->roles->value('id'));
});

test('Sales director can view team member info.', function () {
    $boss = actingAsSalesDirector();
    $manager = createSalesManager($boss);

    $response = get(route('teams.member.overview', $manager));
    $response->assertOk();
    $response->assertInertia(
        fn (AssertableInertia $page) => $page->component('Team/MemberOverview')
            ->has('personal_info')
            ->has('recent_activity')
    );
});

test('Sales manager can view team member info.', function () {
    $boss = actingAsSalesManager();
    $salesRep = createSalesRep($boss);

    $response = get(route('teams.member.overview', $salesRep));
    $response->assertOk();
    $response->assertInertia(
        fn (AssertableInertia $page) => $page->component('Team/MemberOverview')
            ->has('personal_info')
            ->has('recent_activity')
    );
});

// Can a sales director view anyone who is not under him?
test('Sales manager cannot view member who is not under him.', function () {
    $boss = actingAsSalesManager();
    $salesRep = createSalesRep();

    $response = get(route('teams.member.overview', $salesRep));
    $response->assertForbidden();
});

test('Sales Rep do not have access to Team', function () {
    $salesRep = actingAsSalesRep();

    get(route('teams.index'))->assertForbidden();
    get(route('teams.member.add'))->assertForbidden();
    get(route('teams.member.overview', $salesRep))->assertForbidden();
});

test('Remove team member.', function () {
    $boss = actingAsSalesDirector();
    $manager = createSalesManager($boss);

    expect($manager->parent_id)->ToBe($boss->id);
    $response = delete(route('teams.member.destroy', $manager));
    $response->assertRedirect();
    $manager->refresh();
    assertNull($manager->parent_id);
});
