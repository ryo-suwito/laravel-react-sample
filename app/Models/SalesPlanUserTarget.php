<?php

namespace App\Models;

use App\Enums\ReviewCycle;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SalesPlanUserTarget extends Model
{
    use HasFactory;

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'review_cycle' => ReviewCycle::class,
    ];
}
