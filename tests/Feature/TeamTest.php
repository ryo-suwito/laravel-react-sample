<?php

use Inertia\Testing\AssertableInertia;
use function Pest\Laravel\get;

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
