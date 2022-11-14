<?php

namespace Database\Seeders;

use App\Models\SalesTemplate;
use Illuminate\Database\Seeder;

class SalesTemplateSeeder extends Seeder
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

        SalesTemplate::factory()
            ->count(3)
            ->sequence(fn ($sequence) => ['name' => 'Sales Plan Template '.$sequence->index + 1])
            ->create();
    }
}
