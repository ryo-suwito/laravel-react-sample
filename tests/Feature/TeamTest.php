<?php

use Inertia\Testing\AssertableInertia;
use function Pest\Laravel\get;

test('Sales Director can view team listing page.', function () {
    actingAsSalesDirector();
    $responses = get(route('teams.index'));
    $responses->assertInertia(fn (AssertableInertia $page) => $page->component('Team/Index'));
    $responses->assertOk();
});
