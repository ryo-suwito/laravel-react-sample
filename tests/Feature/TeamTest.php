<?php

use App\Models\Role;
use App\Models\User;
use Database\Seeders\UserSeeder;
use Inertia\Testing\AssertableInertia;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\delete;
use function Pest\Laravel\get;
use function Pest\Laravel\post;
use function Pest\Laravel\seed;
use function PHPUnit\Framework\assertEquals;
use function PHPUnit\Framework\assertNull;

test('Sales Director can view team listing page.', function () {
    actingAsSalesDirector();
    $response = get(route('teams.index'));
    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component('Team/Index'));
});

test('Team listing ajax endpoint.', function () {
    seed(UserSeeder::class);
    actingAs(User::first());
    $response = get(route('teams.listing'));
    $response->assertOk();
    $response->assertJsonStructure();
    $response->assertJsonCount(30, 'data');
});

test('Sales Director can access team member form.', function () {
    actingAsSalesDirector();

    $response = get(route('teams.member.add'));
    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component('Team/MemberAdd')
            ->has('lineManagers')
            ->has('roles')
    );
});

test('Sales Director can add a sales manager to the team.', function () {
    $salesDirector = actingAsSalesDirector();
    $role = Role::create(['name' => 'Sales Manager']);
    $payload = [
        'about' => 'Text...',
        'role' => $role->id,
        'first_name' => 'John',
        'last_name' => 'Doe',
        'email' => 'john.doe@example.com',
        'line_manager' => $salesDirector->id,
    ];

    $response = post(route('teams.member.save'), $payload);
    $response->assertCreated();
    $johnDoe = User::firstWhere('email', 'john.doe@example.com');
    assertEquals($role->id, $johnDoe->roles->value('id'));
});

test('Team member overview.', function () {
    $boss = actingAsSalesDirector();
    $manager = createSalesManager($boss);

    $response = get(route('teams.member.overview', $manager));
    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component('Team/MemberOverview')
            ->has('personal_info')
            ->has('recent_activity')
    );
});

test('Remove team member.', function () {
    $boss = actingAsSalesDirector();
    $manager = createSalesManager($boss);

    expect($manager->parent_id)->ToBe($boss->id);
    $response = delete(route('teams.member.destroy', $manager));
    $response->assertOk();
    $manager->refresh();
    assertNull($manager->parent_id);
});
