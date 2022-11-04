<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();
        // create permissions
        Permission::create(['name' => 'view-team-listing']);

        // Developers, please create your user account here.
        // And then add your email to the SUPER_USER env variable.
        // AuthServiceProvider will log you in automatically without going through the login screen.
        $userAdminRole = Role::create(['name' => 'Super Admin'])->givePermissionTo(Permission::all());
        User::factory()->state([
            'name' => 'Eric San',
            'email' => 'eric.san@altern8.sg',
            'password' => Hash::make('eric.san'),
        ])->create()->assignRole($userAdminRole);

        // Sales Director
        $salesDirectorRole = Role::create(['name' => 'Sales Director'])->givePermissionTo(['view-team-listing']);
        User::factory()
            ->count(5)
            ->hasAttached($salesDirectorRole)
            ->create();

        // Sales Managers
        $salesManagerRole = Role::create(['name' => 'Sales Manager']);
        User::factory()
            ->count(10)
            ->hasAttached($salesManagerRole)
            ->create();

        // Sales Representative
        $salesRepresentativeRole = Role::create(['name' => 'Sales Representative']);
        User::factory()
            ->count(20)
            ->hasAttached($salesRepresentativeRole)
            ->create();
    }
}
