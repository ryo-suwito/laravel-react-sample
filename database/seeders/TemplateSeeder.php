<?php

namespace Database\Seeders;

use App\Models\Template;
use Illuminate\Database\Seeder;

class TemplateSeeder extends Seeder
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

        // Template::factory()
        //     ->count(3)
        //     ->sequence(fn ($sequence) => ['name' => 'Sales Plan Template ' . $sequence->index + 1])
        //     ->create();
    }
}
