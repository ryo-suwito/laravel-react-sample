<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Objective extends Model
{
    use HasFactory;

    public function user()
    {
        return $this->hasOneThrough(User::class, PlanUser::class);
    }

    public function Plan()
    {
        return $this->hasOneThrough(Plan::class, PlanUser::class);
    }
}
