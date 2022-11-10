<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;

class Member extends User
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'users';
}
