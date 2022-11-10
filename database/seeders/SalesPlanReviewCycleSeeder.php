<?php

namespace Database\Seeders;

use App\Models\SalesPlanReviewCycle;
use Illuminate\Database\Seeder;

class SalesPlanReviewCycleSeeder extends Seeder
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

        $reviewCycles = ['Weekly', 'Monthly', 'Bi-Monthly', 'Quarterly', 'Annually', 'Half-Yearly'];
        foreach ($reviewCycles as $reviewCycle) {
            SalesPlanReviewCycle::create(['title' => $reviewCycle]);
        }
    }
}
