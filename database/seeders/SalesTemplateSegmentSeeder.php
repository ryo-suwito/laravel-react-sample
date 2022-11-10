<?php

namespace Database\Seeders;

use App\Models\SalesTemplate;
use App\Models\SalesTemplateSegment;
use Illuminate\Database\Seeder;

class SalesTemplateSegmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        if (app()->environment('production')) {
            return;
        }
        foreach (SalesTemplate::get() as $salesTemplate) {
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Building',
                'vertical' => 1,
                'horizontal' => 0,
            ]);
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Shipping',
                'vertical' => 1,
                'horizontal' => 0,
            ]);
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Automotive',
                'vertical' => 1,
                'horizontal' => 0,
            ]);

            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Satisfy',
                'vertical' => 0,
                'horizontal' => 1,
            ]);
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Grow',
                'vertical' => 0,
                'horizontal' => 1,
            ]);
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'New',
                'vertical' => 0,
                'horizontal' => 1,
            ]);
        }
    }
}
