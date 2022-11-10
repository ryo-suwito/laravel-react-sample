<?php

use App\Models\SalesTemplate;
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
        Schema::create('sales_plans', function (Blueprint $table) {
            $table->id();
            $table->foreignIdFor(SalesTemplate::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignId('review_cycle_id');
            $table->string('name');
            $table->string('plan_type');
            $table->dateTime('start_date');
            $table->dateTime('end_date');
            $table->dateTime('completion_date');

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
        Schema::dropIfExists('sales_plans');
    }
};
