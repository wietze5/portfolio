<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Skill extends Model
{
    protected $fillable = ['name', 'level', 'order', 'published'];

    protected $casts = [
        'published' => 'boolean',
    ];
}
