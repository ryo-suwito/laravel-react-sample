<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SalesPlanUser extends Model
{
    use HasFactory;

    const INCOMPLETE = 0;

    const COMPLETED = 1;

    const REJECTED = 2;

    const APPROVED = 3;

    const READY_FOR_REVIEW = 4;

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function verticalSegments()
    {
        return $this->hasMany(SalesPlanUserTarget::class)->where('vertical', 1);
    }
}
