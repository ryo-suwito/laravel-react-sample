<?php

namespace Database\Factories;

use App\Enums\PlanObjectiveType;
use App\Models\PlanUser;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Objective>
 */
class ObjectiveFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
            'plan_user_id' => PlanUser::factory(),
            'objective' => fake()->text(),
            'action' => fake()->text(),
            'due_date' => fake()->dateTime(),
            'team' => fake()->boolean(),
            'type' => [PlanObjectiveType::COMPETENCE, PlanObjectiveType::ENERGEY][random_int(0, 1)],
            'need_help' => fake()->boolean(),
        ];
    }
}
