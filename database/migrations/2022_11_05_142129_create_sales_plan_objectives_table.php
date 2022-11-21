<?php

use App\Models\SalesPlan;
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
        Schema::create('sales_plan_objectives', function (Blueprint $table) {
            $table->id();
            $table->foreignIdFor(SalesPlan::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignIdFor(User::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->string('objective');
            $table->string('action');
            $table->dateTime('due_date');
            $table->boolean('team');
            $table->boolean('energy');
            $table->boolean('competence');
            $table->boolean('need_help');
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
        Schema::dropIfExists('sales_plan_objectives');
    }
};
