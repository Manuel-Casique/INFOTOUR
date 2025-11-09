<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use App\Models\Usuario;

class CookieSessionGuard
{
    public function handle(Request $request, Closure $next)
    {
        $token = $request->cookie('session');
        if (!$token) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        $userId = Cache::get('session_'.$token);
        if (!$userId) {
            return response()->json(['message' => 'Sesión expirada'], 401);
        }

        $usuario = Usuario::with('persona')->find($userId);
        if (!$usuario || $usuario->status != 1) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        // Deja disponible el usuario para controladores
        $request->attributes->set('auth_user', $usuario);

        return $next($request);
    }
}
