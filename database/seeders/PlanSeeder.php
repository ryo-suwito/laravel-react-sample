<?php

namespace Database\Seeders;

use App\Enums\PlanObjectiveType;
use App\Enums\PlanStatus;
use App\Enums\PlanType;
use App\Enums\PlanUserStatus;
use App\Enums\ReviewCycle;
use App\Models\Objective;
use App\Models\Plan;
use App\Models\PlanUser;
use App\Models\Role;
use App\Models\Segment;
use App\Models\Target;
use App\Models\Template;
use App\Models\User;
use Illuminate\Database\Seeder;

class PlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        if (!app()->environment('local')) {
            return;
        }

        Template::factory()
            ->count(2)
            ->sequence(fn ($sequence) => ['name' => 'Sales Plan Template ' . $sequence->index + 1])
            ->create();

        foreach (Template::get() as $Template) {
            Segment::create([
                'template_id' => $Template->id,
                'name' => 'Building',
                'type' => Segment::PRIMARY,
            ]);
            Segment::create([
                'template_id' => $Template->id,
                'name' => 'Shipping',
                'type' => Segment::PRIMARY,
            ]);
            Segment::create([
                'template_id' => $Template->id,
                'name' => 'Automotive',
                'type' => Segment::PRIMARY,
            ]);

            Segment::create([
                'template_id' => $Template->id,
                'name' => 'Satisfy',
                'type' => Segment::SECONDARY,
            ]);
            Segment::create([
                'template_id' => $Template->id,
                'name' => 'Grow',
                'type' => Segment::SECONDARY,
            ]);
            Segment::create([
                'template_id' => $Template->id,
                'name' => 'New',
                'type' => Segment::SECONDARY,
            ]);
        }

        foreach (Template::get() as $Template) {
            Plan::factory()
                ->for($Template)
                ->sequence(fn ($sequence) => ['name' => 'Sales Plan 202' . $sequence->index + 1, 'plan_type' => PlanType::BOTTOM_UP], fn ($sequence) => ['name' => 'Sales Plan 202' . $sequence->index + 1, 'plan_type' => PlanType::TOP_DOWN])
                ->state(['review_cycle' => ReviewCycle::QUARTERLY, 'status' => PlanStatus::ACTIVE, 'tenant_id' => $Template->tenant_id])
                ->count(2)
                ->create();
        }
        foreach (Plan::get() as $Plan) {
            foreach (User::whereHas('roles', fn ($query) => $query->whereIn('roles.name', [Role::SALES_MANAGER, Role::SALES_REP]))->get() as $user) {
                $PlanUser = PlanUser::create([
                    'plan_id' => $Plan->id,
                    'user_id' => $user->id,
                    'assigned_date' => now(),
                    'status' => PlanUserStatus::INCOMPLETE,
                ]);

                // $own_target_activity = 100 / ($Plan->Template->primarySegments->count() * $Plan->Template->secondarySegments->count());
                // $own_target_result = 10000 / ($Plan->Template->primarySegments->count() * $Plan->Template->secondarySegments->count());
                foreach (range(0, $Plan->cycleCountPerYear()) as $count) {
                    foreach ($Plan->Template->primarySegments as $primarySegment) {
                        foreach ($Plan->Template->secondarySegments as $secondarySegment) {
                            Target::create([
                                'plan_user_id' => $PlanUser->id,
                                'primary_segment_id' => $primarySegment->id,
                                'secondary_segment_id' => $secondarySegment->id,
                                'review_cycle' => $Plan->review_cycle,
                                'period' => $count,
                                // 'assigned_target_activity' => $assigned_target_activity,
                                // 'assigned_target_result' => $assigned_target_result,
                                'own_target_activity' => (int) random_int(10, 100),
                                'own_target_result' => (int) random_int(10000, 100000),
                            ]);
                        }
                    }
                }

                // Objectives
                foreach (range(0, random_int(1, 3)) as $competence) {
                    $user->objectives()->create([
                        'plan_user_id' => $PlanUser->id,
                        'objective' => fake()->sentence,
                        'action' => fake()->sentence,
                        'due_date' => fake()->date,
                        'team' => fake()->boolean,
                        'type' => PlanObjectiveType::COMPETENCE,
                        'need_help' => fake()->boolean
                    ]);
                }

                foreach (range(0, random_int(1, 3)) as $energy) {
                    $user->objectives()->create([
                        'plan_user_id' => $PlanUser->id,
                        'objective' => fake()->sentence,
                        'action' => fake()->sentence,
                        'due_date' => fake()->date,
                        'team' => fake()->boolean,
                        'type' => PlanObjectiveType::ENERGEY,
                        'need_help' => fake()->boolean
                    ]);
                }
            }
        }
    }
}
