<?php

namespace Database\Seeders;

use App\Models\SalesPlan;
use App\Models\SalesTemplate;
use Illuminate\Database\Seeder;

class SalesPlanSeeder extends Seeder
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
            SalesPlan::factory()
                ->for($salesTemplate)
                ->sequence(fn ($sequence) => ['name' => 'Sales Plan 202'.$sequence->index + 1])
                ->count(2)
                ->create();
        }
    }
}
