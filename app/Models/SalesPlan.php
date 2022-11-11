<?php

namespace App\Models;

use App\Enums\ReviewCycle;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SalesPlan extends Model
{
    use HasFactory;

    const BOTTOM_UP = 'bottom-up';

    const TOP_DOWN = 'top-down';

    const DRAFT = 1;

    const ACTIVE = 2;

    public function cycleCountPerYear()
    {
        return ReviewCycle::cycleCountPerYear($this->review_cycle_id);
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
