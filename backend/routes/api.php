<?php

use App\Http\Controllers\Api\ItemController;
use App\Http\Controllers\Auth\TokenController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::get('/items', [ItemController::class, 'index']);
Route::get('/items/{item}', [ItemController::class, 'show']);

// Protected routes (require Sanctum authentication)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/items', [ItemController::class, 'store']);
    Route::put('/items/{item}', [ItemController::class, 'update']);
    Route::delete('/items/{item}', [ItemController::class, 'destroy']);
    
    // Token management
    Route::post('/token/generate', [TokenController::class, 'generateToken']);
    Route::post('/token/revoke', [TokenController::class, 'revokeToken']);
});

