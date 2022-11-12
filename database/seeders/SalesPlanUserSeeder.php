<?php

namespace Database\Seeders;

use App\Enums\SalesPlanUserStatus;
use App\Models\SalesPlan;
use App\Models\SalesPlanUser;
use App\Models\User;
use Illuminate\Database\Seeder;

class SalesPlanUserSeeder extends Seeder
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
        foreach (SalesPlan::get() as $salesPlan) {
            foreach (User::get() as $user) {
                SalesPlanUser::create([
                    'sales_plan_id' => $salesPlan->id,
                    'user_id' => $user->id,
                    'assigned_date' => now(),
                    'status' => SalesPlanUserStatus::INCOMPLETE,
                ]);
            }
        }
    }
}
