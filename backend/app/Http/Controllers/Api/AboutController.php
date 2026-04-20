<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\About;

class AboutController extends Controller
{
    public function show()
    {
        return About::latest()->first() ?? response()->json(null);
    }
}
