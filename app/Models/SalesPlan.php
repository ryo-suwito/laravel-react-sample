<?php

namespace App\Models;

use App\Enums\ReviewCycle;
use App\Enums\SalesPlanStatus;
use App\Enums\SalesPlanType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SalesPlan extends Model
{
    use HasFactory;

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'review_cycle' => ReviewCycle::class,
        'plan_type' => SalesPlanType::class,
        'status' => SalesPlanStatus::class,
    ];

    /**
     * The attributes that aren't mass assignable.
     *
     * @var array
     */
    protected $guarded = [];

    public function cycleCountPerYear()
    {
        return $this->review_cycle->cycleCountPerYear();
    }

    public function salesTemplate()
    {
        return $this->belongsTo(SalesTemplate::class);
    }

    public function users()
    {
        return $this->hasManyThrough(User::class, SalesPlanUser::class, 'user_id', 'id');
    }
}
