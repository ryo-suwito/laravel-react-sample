<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SalesTemplateSegment extends Model
{
    use HasFactory;

    const PRIMARY = 1;

    const SECONDARY = 2;

    /**
     * The attributes that aren't mass assignable.
     *
     * @var array
     */
    protected $guarded = [];

    public function salesTemplate()
    {
        return $this->belongsTo(SalesTemplate::class);
    }
}
