<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SalesTemplate extends Model
{
    use HasFactory;

    /**
     * The attributes that aren't mass assignable.
     *
     * @var array
     */
    protected $guarded = [];

    public function primarySegments()
    {
        return $this->hasMany(SalesTemplateSegment::class)->where('type', 1);
    }

    public function secondarySegments()
    {
        return $this->hasMany(SalesTemplateSegment::class)->where('type', 2);
    }
}
