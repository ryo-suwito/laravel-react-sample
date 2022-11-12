<?php

namespace Database\Factories;

use App\Enums\ReviewCycle;
use App\Enums\SalesPlanStatus;
use App\Enums\SalesPlanType;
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
            'review_cycle' => ReviewCycle::QUARTERLY,
            'name' => fake()->name(),
            'plan_type' => SalesPlanType::BOTTOM_UP,
            'start_date' => fake()->dateTime(),
            'end_date' => fake()->dateTime(),
            'due_date' => fake()->dateTime(),
            'status' => SalesPlanStatus::DRAFT,
        ];
    }
}
