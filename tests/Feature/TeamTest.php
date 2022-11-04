<?php

use App\Models\Role;
use App\Models\User;
use Inertia\Testing\AssertableInertia;
use function Pest\Laravel\get;
use function Pest\Laravel\post;
use function PHPUnit\Framework\assertEquals;

test('Sales Director can view team listing page.', function () {
    actingAsSalesDirector();
    $response = get(route('teams.index'));
    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component('Team/Index'));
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
