<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;

class ProjectController extends Controller
{
    public function index()
    {
        return Project::where('published', true)
            ->orderBy('order')
            ->get(['id', 'title', 'slug', 'description', 'url', 'github_url', 'tags', 'image']);
    }
}
