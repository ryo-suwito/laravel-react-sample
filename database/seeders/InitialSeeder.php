<?php

namespace Database\Seeders;

use App\Models\Tenant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class InitialSeeder extends Seeder
{
    /**
     * 
     * To be run on production
     * 
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $tenant = Tenant::factory()->state([
            'name' => '3S'
        ])->create()->first();

        // Staff
        $staffRole = Role::firstWhere(['name' => 'Tenant Admin']);

        User::factory()->state([
            'tenant_id' => $tenant->id,
            'first_name' => 'Eric',
            'last_name' => 'San',
            'email' => 'eric.san@altern8.sg',
        ])->create()->assignRole($staffRole);

        User::factory()->state([
            'tenant_id' => $tenant->id,
            'first_name' => 'Kenneth',
            'last_name' => 'Lim',
            'email' => 'kenneth.lim@altern8.sg',
        ])->create()->assignRole($staffRole);

        User::factory()->state([
            'tenant_id' => $tenant->id,
            'first_name' => 'Joseph',
            'last_name' => 'Dicdican',
            'email' => 'jdicdican@nerubia.com',
        ])->create()->assignRole($staffRole);        
    }
}
