<?php

namespace App\Models;

use App\Enums\SalesPlanUserStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SalesPlanUser extends Model
{
    use HasFactory;

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'status' => SalesPlanUserStatus::class,
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function salesPlan()
    {
        return $this->belongsTo(SalesPlan::class);
    }
}
