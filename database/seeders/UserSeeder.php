<?php

namespace Database\Seeders;

use App\Models\Tenant;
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
        app(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();

        // Developers, please create your user account here.
        // And then add your email to the SUPER_USER env variable.
        // AuthServiceProvider will log you in automatically without going through the login screen.
        // $userAdminRole = Role::create(['name' => 'Super Admin'])->givePermissionTo(Permission::all());
        // User::factory()->state([
        //     'name' => 'Eric San',
        //     'email' => 'eric.san@altern8.sg',
        //     'password' => Hash::make('eric.san'),
        // ])->create()->assignRole($userAdminRole);

        $tenant = Tenant::first();
        // Sales Director
        $salesDirectorRole = Role::firstWhere(['name' => 'Sales Director']);
        $salesDirectors = User::factory()
            ->count(5)
            ->state(['tenant_id' => $tenant->id])
            ->hasAttached($salesDirectorRole)
            ->create();

        $salesManagerRole = Role::firstWhere(['name' => 'Sales Manager']);
        foreach ($salesDirectors as $salesDirector) {
            // Sales Managers
            User::factory()
                ->count(5)
                ->state(['tenant_id' => $tenant->id])
                ->hasAttached($salesManagerRole)
                ->for($salesDirector, 'parent')
                ->create();
        }

        // Sales Representatives for each Sales Manager
        $salesRepresentativeRole = Role::firstWhere(['name' => 'Sales Representative']);
        $salesManagers = User::role('Sales Manager')->get();
        foreach ($salesManagers as $salesManager) {
            User::factory()
                ->count(5)
                ->state(['tenant_id' => $tenant->id])
                ->for($salesManager, 'parent')
                ->hasAttached($salesRepresentativeRole)
                ->create();
        }
    }
}
