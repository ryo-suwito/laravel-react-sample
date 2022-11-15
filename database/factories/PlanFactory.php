<?php

namespace Database\Factories;

use App\Enums\ReviewCycle;
use App\Enums\PlanStatus;
use App\Enums\PlanType;
use App\Models\Template;
use App\Models\Tenant;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Plan>
 */
class PlanFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
            'tenant_id' => Tenant::factory(),
            'template_id' => Template::factory(),
            'review_cycle' => ReviewCycle::QUARTERLY,
            'name' => fake()->name(),
            'plan_type' => PlanType::BOTTOM_UP,
            'start_date' => fake()->dateTime(),
            'end_date' => fake()->dateTime(),
            'due_date' => fake()->dateTime(),
            'status' => PlanStatus::DRAFT,
        ];
    }
}
