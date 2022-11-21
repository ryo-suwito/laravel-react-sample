<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\Tenant;
use App\Models\User;
use Illuminate\Database\Seeder;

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
        $tenant = Tenant::first();
        // Sales Director
        $salesDirectorRole = Role::whereName(Role::SALES_DIRECTOR)->first();
        $salesDirectors = User::factory()
            ->count(5)
            ->state(['tenant_id' => $tenant->id])
            ->hasAttached($salesDirectorRole)
            ->create();

        $salesManagerRole = Role::whereName(Role::SALES_MANAGER)->first();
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
        $salesRepresentativeRole = Role::whereName(Role::SALES_REP)->first();
        $salesManagers = User::role(Role::SALES_MANAGER)->get();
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
