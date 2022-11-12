<?php

namespace Database\Seeders;

use App\Enums\ReviewCycle;
use App\Enums\SalesPlanStatus;
use App\Enums\SalesPlanType;
use App\Enums\SalesPlanUserStatus;
use App\Models\Role;
use App\Models\SalesPlan;
use App\Models\SalesPlanUser;
use App\Models\SalesPlanUserTarget;
use App\Models\SalesTemplate;
use App\Models\SalesTemplateSegment;
use App\Models\User;
use Illuminate\Database\Seeder;

class SalesPlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        if (app()->environment('production')) {
            return;
        }

        SalesTemplate::factory()
            ->count(2)
            ->sequence(fn ($sequence) => ['name' => 'Sales Plan Template '.$sequence->index + 1])
            ->create();

        foreach (SalesTemplate::get() as $salesTemplate) {
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Building',
                'type' => SalesTemplateSegment::PRIMARY,
            ]);
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Shipping',
                'type' => SalesTemplateSegment::PRIMARY,
            ]);
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Automotive',
                'type' => SalesTemplateSegment::PRIMARY,
            ]);

            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Satisfy',
                'type' => SalesTemplateSegment::SECONDARY,
            ]);
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'Grow',
                'type' => SalesTemplateSegment::SECONDARY,
            ]);
            SalesTemplateSegment::create([
                'sales_template_id' => $salesTemplate->id,
                'name' => 'New',
                'type' => SalesTemplateSegment::SECONDARY,
            ]);
        }

        foreach (SalesTemplate::get() as $salesTemplate) {
            SalesPlan::factory()
                ->for($salesTemplate)
                ->sequence(fn ($sequence) => ['name' => 'Sales Plan 202'.$sequence->index + 1, 'plan_type' => SalesPlanType::BOTTOM_UP], fn ($sequence) => ['name' => 'Sales Plan 202'.$sequence->index + 1, 'plan_type' => SalesPlanType::TOP_DOWN])
                ->state(['review_cycle' => ReviewCycle::QUARTERLY, 'status' => SalesPlanStatus::ACTIVE, 'tenant_id' => $salesTemplate->tenant_id])
                ->count(2)
                ->create();
        }
        foreach (SalesPlan::get() as $salesPlan) {
            foreach (User::whereHas('roles', fn ($query) => $query->whereIn('roles.name', [Role::SALES_MANAGER, Role::SALES_REP]))->get() as $user) {
                $salesPlanUser = SalesPlanUser::create([
                    'sales_plan_id' => $salesPlan->id,
                    'user_id' => $user->id,
                    'assigned_date' => now(),
                    'status' => SalesPlanUserStatus::INCOMPLETE,
                ]);
                $own_target_activity = 100 / ($salesPlan->salesTemplate->primarySegments->count() * $salesPlan->salesTemplate->secondarySegments->count());
                $own_target_result = 10000 / ($salesPlan->salesTemplate->primarySegments->count() * $salesPlan->salesTemplate->secondarySegments->count());
                foreach (range(0, $salesPlan->cycleCountPerYear()) as $count) {
                    foreach ($salesPlan->salesTemplate->primarySegments as $primarySegment) {
                        foreach ($salesPlan->salesTemplate->secondarySegments as $secondarySegment) {
                            SalesPlanUserTarget::create([
                                'sales_plan_user_id' => $salesPlanUser->id,
                                'primary_segment_id' => $primarySegment->id,
                                'secondary_segment_id' => $secondarySegment->id,
                                'review_cycle' => $salesPlan->review_cycle,
                                'period' => $count,
                                // 'assigned_target_activity' => $assigned_target_activity,
                                // 'assigned_target_result' => $assigned_target_result,
                                'own_target_activity' => (int) $own_target_activity,
                                'own_target_result' => (int) $own_target_result,
                            ]);
                        }
                    }
                }
            }
        }
    }
}
