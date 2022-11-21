<?php

namespace Database\Factories;

use App\Models\SalesPlan;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SalesPlanObjective>
 */
class SalesPlanObjectiveFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
            'user_id' => User::factory(),
            'sales_plan_id' => SalesPlan::factory(),
            'objective' => fake()->text(),
            'action' => fake()->text(),
            'due_date' => fake()->dateTime(),
            'team' => fake()->boolean(),
            'energy' => fake()->boolean(),
            'competence' => fake()->boolean(),
            'need_help' => fake()->boolean(),
        ];
    }
}
