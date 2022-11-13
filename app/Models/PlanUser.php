<?php

namespace App\Models;

use App\Enums\PlanUserStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PlanUser extends Model
{
    use HasFactory;

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'status' => PlanUserStatus::class,
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function Plan()
    {
        return $this->belongsTo(Plan::class);
    }
}
