<?php

namespace Database\Factories;

use App\Models\SalesTemplate;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SalesTemplateSegment>
 */
class SalesTemplateSegmentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
            'sales_template_id' => SalesTemplate::class,
            'name' => fake()->text(),
            'vertical' => fake()->boolean(),
            'horizontal' => fake()->boolean(),
        ];
    }
}
