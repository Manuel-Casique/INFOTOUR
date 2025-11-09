<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class CorsLocalDev
{
    public function handle(Request $request, Closure $next)
    {
        // Solo permitimos el frontend local
        $allowedOrigin = 'http://localhost:3000';

        // Responder preflight (OPTIONS) de inmediato
        if ($request->isMethod('OPTIONS')) {
            return response('')
                ->header('Access-Control-Allow-Origin', $allowedOrigin)
                ->header('Vary', 'Origin')
                ->header('Access-Control-Allow-Credentials', 'true')
                ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
                ->header('Access-Control-Allow-Headers', 'Content-Type, X-Requested-With, X-CSRF-Token');
        }

        // Dejar pasar la petición y añadir headers CORS a la respuesta
        $response = $next($request);

        return $response
            ->header('Access-Control-Allow-Origin', $allowedOrigin)
            ->header('Vary', 'Origin')
            ->header('Access-Control-Allow-Credentials', 'true');
    }
}
