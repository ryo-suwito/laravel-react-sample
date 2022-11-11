<?php

namespace Database\Factories;

use App\Enums\ReviewCycle;
use App\Models\SalesPlan;
use App\Models\SalesTemplate;
use App\Models\Tenant;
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
            'tenant_id' => Tenant::factory(),
            'sales_template_id' => SalesTemplate::factory(),
            'review_cycle_id' => ReviewCycle::QUARTERLY,
            'name' => fake()->name(),
            'approach' => SalesPlan::BOTTOM_UP,
            'start_date' => fake()->dateTime(),
            'end_date' => fake()->dateTime(),
            'completion_date' => fake()->dateTime(),
            'status' => SalesPlan::DRAFT,
        ];
    }
}
