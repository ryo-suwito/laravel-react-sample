<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SalesPlanUser extends Model
{
    use HasFactory;

    const STATUS_DRAFT = 1;

    const STATUS_PENDING = 2;

    const STATUS_APPROVED = 3;
}
