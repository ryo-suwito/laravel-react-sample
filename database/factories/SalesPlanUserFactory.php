<?php

namespace Database\Factories;

use App\Enums\SalesPlanUserStatus;
use App\Models\SalesPlan;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SalesPlanUser>
 */
class SalesPlanUserFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
            'sales_plan_id' => SalesPlan::factory(),
            'user_id' => User::factory(),
            'assigned_date' => fake()->dateTime(),
            'status' => SalesPlanUserStatus::INCOMPLETE,
        ];
    }
}
