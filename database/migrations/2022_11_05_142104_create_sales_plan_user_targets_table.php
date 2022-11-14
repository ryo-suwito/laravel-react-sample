<?php

use App\Models\SalesPlanUser;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('sales_plan_user_targets', function (Blueprint $table) {
            $table->id();
            $table->foreignIdFor(SalesPlanUser::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignId('primary_segment_id')->constrained('sales_template_segments')->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignId('secondary_segment_id')->constrained('sales_template_segments')->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignId('review_cycle_id')->comment('for reference only, should match with the sales_plans table.');
            $table->unsignedTinyInteger('period')->comment('2022, 2022-Q1, 2022-Q2, 2022-Q3, 2022-Q4');
            $table->unsignedInteger('assigned_target_result')->nullable()->comment('for top-down approach, director/manager assign target.');
            $table->unsignedInteger('assigned_target_activity')->nullable()->comment('for top-down approach, director/manager assign target.');
            $table->unsignedInteger('own_target_result')->nullable();
            $table->unsignedInteger('own_target_activity')->nullable();
            $table->foreignId('approved_by')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('sales_plan_user_targets');
    }
};
