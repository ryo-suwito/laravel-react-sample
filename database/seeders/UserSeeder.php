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
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Developers, please create your user account here.
        // And then add your email to the SUPER_USER env variable.
        // AuthServiceProvider will log you in automatically without going through the login screen.
        // $userAdminRole = Role::create(['name' => 'Super Admin'])->givePermissionTo(Permission::all());
        // User::factory()->state([
        //     'name' => 'Eric San',
        //     'email' => 'eric.san@altern8.sg',
        //     'password' => Hash::make('eric.san'),
        // ])->create()->assignRole($userAdminRole);

        // reset cached roles and permissions

        // create permissions
        Permission::create(['name' => 'view-team-listing']);

        // Sales Director
        $salesDirectorRole = Role::create(['name' => 'Sales Director'])->givePermissionTo(['view-team-listing']);
        $salesDirectors = User::factory()
            ->count(5)
            ->hasAttached($salesDirectorRole)
            ->create();

        $salesManagerRole = Role::create(['name' => 'Sales Manager']);
        foreach ($salesDirectors as $salesDirector) {
            // Sales Managers
            User::factory()
                ->count(5)
                ->hasAttached($salesManagerRole)
                ->for($salesDirector, 'parent')
                ->create();
        }

        // Sales Representatives for each Sales Manager
        $salesRepresentativeRole = Role::create(['name' => 'Sales Representative']);
        $salesManagers = User::role('Sales Manager')->get();
        foreach ($salesManagers as $salesManager) {
            User::factory()
                ->count(5)
                ->for($salesManager, 'parent')
                ->hasAttached($salesRepresentativeRole)
                ->create();
        }
    }
}
