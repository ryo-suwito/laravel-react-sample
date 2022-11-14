<?php

use App\Models\SalesTemplate;
use App\Models\Tenant;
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
            $table->foreignIdFor(Tenant::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignIdFor(SalesTemplate::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignId('review_cycle_id');
            $table->string('name');
            $table->string('approach');
            $table->dateTime('start_date');
            $table->dateTime('end_date');
            $table->dateTime('completion_date');
            $table->unsignedTinyInteger('status');
            $table->timestamp('published_at')->nullable();
            $table->foreignId('published_by')->nullable();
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
