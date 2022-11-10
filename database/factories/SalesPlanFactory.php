<?php

namespace Database\Factories;

use App\Models\SalesTemplate;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SalesPlan>
 */
class SalesPlanFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
            'sales_template_id' => SalesTemplate::factory(),
            'review_cycle_id' => 1,
            'name' => fake()->name(),
            'plan_type' => 'bottom-up',
            'start_date' => fake()->dateTime(),
            'end_date' => fake()->dateTime(),
            'completion_date' => fake()->dateTime(),
        ];
    }
}
