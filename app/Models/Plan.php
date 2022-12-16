<?php

namespace App\Models;

use App\Enums\ReviewCycle;
use App\Enums\PlanStatus;
use App\Enums\PlanType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Plan extends Model
{
    use HasFactory;

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'review_cycle' => ReviewCycle::class,
        'plan_type' => PlanType::class,
        'status' => PlanStatus::class,
    ];

    protected $dates = [
        'start_date',
        'end_date',
        'due_date',
        'published_at',
        'completed_on',
        'created_at',
        'updated_at',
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

    public function planTypeLabel()
    {
        return $this->plan_type->label();
    }

    public function template()
    {
        return $this->belongsTo(Template::class);
    }

    public function users()
    {
        return $this->hasManyThrough(User::class, PlanUser::class, 'user_id', 'id');
    }

    public function publisher()
    {
        return $this->belongsTo(User::class, 'published_by');
    }
}
