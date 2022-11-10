<?php

namespace Database\Seeders;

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
    }
}
