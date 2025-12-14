<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'CAN 2025 Hub API',
        'version' => '1.0.0',
    ]);
});

