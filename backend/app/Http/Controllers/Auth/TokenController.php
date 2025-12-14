<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class TokenController extends Controller
{
    /**
     * Generate a new API token for the authenticated user.
     */
    public function generateToken(Request $request): JsonResponse
    {
        $user = Auth::user();
        
        // Revoke all existing tokens
        $user->tokens()->delete();
        
        // Create a new token
        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'token' => $token,
            'message' => 'API token generated successfully',
        ]);
    }

    /**
     * Revoke the current API token.
     */
    public function revokeToken(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Token revoked successfully',
        ]);
    }
}

