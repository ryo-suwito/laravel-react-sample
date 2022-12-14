<?php

namespace Database\Seeders;

use App\Models\Template;
use App\Models\Segment;
use Illuminate\Database\Seeder;

class SegmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        if (!app()->environment('local')) {
            return;
        }
        // foreach (Template::get() as $Template) {
        //     Segment::create([
        //         'template_id' => $Template->id,
        //         'name' => 'Building',
        //         'vertical' => 1,
        //         'horizontal' => 0,
        //     ]);
        //     Segment::create([
        //         'template_id' => $Template->id,
        //         'name' => 'Shipping',
        //         'vertical' => 1,
        //         'horizontal' => 0,
        //     ]);
        //     Segment::create([
        //         'template_id' => $Template->id,
        //         'name' => 'Automotive',
        //         'vertical' => 1,
        //         'horizontal' => 0,
        //     ]);

        //     Segment::create([
        //         'template_id' => $Template->id,
        //         'name' => 'Satisfy',
        //         'vertical' => 0,
        //         'horizontal' => 1,
        //     ]);
        //     Segment::create([
        //         'template_id' => $Template->id,
        //         'name' => 'Grow',
        //         'vertical' => 0,
        //         'horizontal' => 1,
        //     ]);
        //     Segment::create([
        //         'template_id' => $Template->id,
        //         'name' => 'New',
        //         'vertical' => 0,
        //         'horizontal' => 1,
        //     ]);
        // }
    }
}
