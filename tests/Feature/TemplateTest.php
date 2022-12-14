<?php

use App\Models\Segment;
use App\Models\Template;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseCount;
use function Pest\Laravel\assertDatabaseHas;
use function Pest\Laravel\assertDatabaseMissing;
use function Pest\Laravel\delete;
use function Pest\Laravel\get;
use function Pest\Laravel\post;
use function Pest\Laravel\put;

test('Sales director can create/update/delete sales template.', function () {
    actingAs(createSalesDirector());
    get(route('templates.create'))->assertOk();

    $payload = [
        'name' => 'New Sales Plan Template',
    ];

    post(route('templates.store', $payload))->assertRedirect();

    assertDatabaseHas('templates', $payload);

    $payload = [
        'name' => 'Updated Sales Plan Template',
    ];

    $Template = Template::first();
    get(route('templates.edit', $Template))->assertOk();
    put(route('templates.update', $Template), $payload)->assertOk();

    get(route('templates.index'))->assertOk();

    delete(route('templates.destroy', $Template))->assertRedirect();
});

test('Staff can create/update/delete sales template.', function () {
    actingAs(createStaff());
    get(route('templates.create'))->assertOk();

    $payload = [
        'name' => 'New Sales Plan Template',
    ];

    post(route('templates.store', $payload))->assertRedirect();

    assertDatabaseHas('templates', $payload);

    $payload = [
        'name' => 'Updated Sales Plan Template',
    ];

    $Template = Template::first();
    get(route('templates.edit', $Template))->assertOk();
    put(route('templates.update', $Template), $payload)->assertOk();

    get(route('templates.index'))->assertOk();

    delete(route('templates.destroy', $Template))->assertRedirect();
});


test('Update Step 1 Segmentation.', function () {
    $sd = createSalesDirector();
    actingAs($sd);

    $template = Template::factory()->create();

    $payload = [
        'primary' => [
            'Primary 1',
            'Primary 2'
        ],
        'secondary' => [
            'Secondary 1',
            'Secondary 2'
        ]
    ];

    put(route('templates.create.step1.save', $template), $payload);

    assertDatabaseCount('segments', 4);
    assertDatabaseHas('segments', ['name' => 'Primary 1', 'type' => Segment::PRIMARY, 'template_id' => $template->id]);
    assertDatabaseHas('segments', ['name' => 'Primary 2', 'type' => Segment::PRIMARY, 'template_id' => $template->id]);
    assertDatabaseHas('segments', ['name' => 'Secondary 1', 'type' => Segment::SECONDARY, 'template_id' => $template->id]);
    assertDatabaseHas('segments', ['name' => 'Secondary 2', 'type' => Segment::SECONDARY, 'template_id' => $template->id]);

    $payload = [
        'primary' => [
            'Primary 1',
            'Primary 2',
            'Primary 3'
        ],
        'secondary' => [
            'Secondary 1 updated',
            'Secondary 2'
        ]
    ];

    put(route('templates.create.step1.save', $template), $payload);

    assertDatabaseHas('segments', ['name' => 'Primary 3', 'type' => Segment::PRIMARY, 'template_id' => $template->id]);
    assertDatabaseHas('segments', ['name' => 'Secondary 1 updated', 'type' => Segment::SECONDARY, 'template_id' => $template->id]);
    assertDatabaseMissing('segments', ['name' => 'Secondary 1', 'type' => Segment::SECONDARY, 'template_id' => $template->id]);
    assertDatabaseCount('segments', 5);
});
