<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'title', 'slug', 'description', 'url', 'github_url',
        'tags', 'image', 'order', 'published',
    ];

    protected $casts = [
        'tags' => 'array',
        'published' => 'boolean',
    ];
}
