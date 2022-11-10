<?php

use App\Models\SalesPlan;
use App\Models\SalesTemplateSegment;
use App\Models\User;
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
        Schema::create('sales_plan_user_segments', function (Blueprint $table) {
            $table->id();
            $table->foreignIdFor(SalesPlan::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignIdFor(User::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignIdFor(SalesTemplateSegment::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->unsignedInteger('assigned_target_result')->nullable();
            $table->unsignedInteger('assigned_target_activity')->nullable();
            $table->unsignedInteger('own_target_result')->nullable();
            $table->unsignedInteger('own_target_activity')->nullable();
            $table->string('type');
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
        Schema::dropIfExists('sales_plan_user_segments');
    }
};
