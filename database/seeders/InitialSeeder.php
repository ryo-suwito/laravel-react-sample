<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\Tenant;
use App\Models\User;
use Illuminate\Database\Seeder;

class InitialSeeder extends Seeder
{
    /**
     * To be run on production
     *
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $tenant = Tenant::create([
            'name' => '3S',
        ]);

        // Staff
        $staffRole = Role::whereName(Role::STAFF)->first();
        $admin = Role::whereName(Role::TENANT_ADMIN)->first();


        User::create([
            'tenant_id' => $tenant->id,
            'first_name' => 'Eric',
            'last_name' => 'San',
            'email' => 'eric.san@altern8.sg',
            'email_verified_at' => now(),
        ])->assignRole([$staffRole, $admin]);

        User::create([
            'tenant_id' => $tenant->id,
            'first_name' => 'Kenneth',
            'last_name' => 'Lim',
            'email' => 'kenneth.lim@altern8.sg',
            'email_verified_at' => now(),
        ])->assignRole([$staffRole, $admin]);

        User::create([
            'tenant_id' => $tenant->id,
            'first_name' => 'Joseph',
            'last_name' => 'Dicdican',
            'email' => 'testjosephd1@josephdicdicangmail.onmicrosoft.com',
            'email_verified_at' => now(),
        ])->assignRole([$staffRole, $admin]);
    }
}
