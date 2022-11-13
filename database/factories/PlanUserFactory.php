<?php

namespace Database\Factories;

use App\Enums\PlanUserStatus;
use App\Models\Plan;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\PlanUser>
 */
class PlanUserFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
            'plan_id' => Plan::factory(),
            'user_id' => User::factory(),
            'assigned_date' => fake()->dateTime(),
            'status' => PlanUserStatus::INCOMPLETE,
        ];
    }
}
