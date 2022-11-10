<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */

    //  Mute to prevent notification emails for new users
    use WithoutModelEvents;

    public function run()
    {
        $this->call([
            RoleAndPermissionSeeder::class,
            InitialSeeder::class,
            TenantSeeder::class,
            UserSeeder::class,
            SalesPlanSeeder::class,
            SalesPlanTemplateSeeder::class,
            SalesPlanReviewCycleSeeder::class,
            SalesPlanTemplateSegmentSeeder::class,
        ]);
    }
}
