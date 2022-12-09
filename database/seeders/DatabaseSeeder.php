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
        if (!app()->environment('local')) {
            $this->call([
                RoleAndPermissionSeeder::class,
                InitialSeeder::class,
            ]);
        } else {
            $this->call([
                RoleAndPermissionSeeder::class,
                InitialSeeder::class,
                TenantSeeder::class,
                UserSeeder::class,
                PlanSeeder::class,
            ]);
        }
    }
}
