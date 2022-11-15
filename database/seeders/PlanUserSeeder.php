<?php

namespace Database\Seeders;

use App\Enums\PlanUserStatus;
use App\Models\Plan;
use App\Models\PlanUser;
use App\Models\User;
use Illuminate\Database\Seeder;

class PlanUserSeeder extends Seeder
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
        foreach (Plan::get() as $Plan) {
            foreach (User::get() as $user) {
                PlanUser::create([
                    'plan_id' => $Plan->id,
                    'user_id' => $user->id,
                    'assigned_date' => now(),
                    'status' => PlanUserStatus::INCOMPLETE,
                ]);
            }
        }
    }
}
