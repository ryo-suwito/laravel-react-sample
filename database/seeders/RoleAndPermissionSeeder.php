<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleAndPermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // create permissions
        Permission::create(['name' => 'access-teams']);

        // create roles.
        Role::create(['name' => 'Super Admin'])->givePermissionTo(Permission::all());
        Role::create(['name' => 'Staff'])->givePermissionTo(Permission::all());
        Role::create(['name' => 'Tenant Admin'])->givePermissionTo(['access-teams']);
        Role::create(['name' => 'Sales Director'])->givePermissionTo(['access-teams']);
        Role::create(['name' => 'Sales Manager'])->givePermissionTo(['access-teams']);
        Role::create(['name' => 'Sales Representative']);
    }
}
