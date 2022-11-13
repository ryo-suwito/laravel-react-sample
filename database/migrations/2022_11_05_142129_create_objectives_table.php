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
        Schema::create('objectives', function (Blueprint $table) {
            $table->id();
            $table->foreignIdFor(SalesPlanUser::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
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
        Schema::dropIfExists('objectives');
    }
};
