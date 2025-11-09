<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use App\Models\Usuario;
use Illuminate\Support\Facades\DB;


class AuthController extends Controller
{
    public function login(Request $request)
    {
        try {
            $data = $request->validate([
                'user'     => ['required','string'],
                'pass'     => ['required','string'],
                'remember' => ['nullable','boolean'],
            ]);

            // Busca usuario activo por username
            $usuario = \App\Models\Usuario::with('persona')
                ->where('username', $data['user'])
                ->where('status', 1)
                ->first();

            if (!$usuario) {
                return response()->json(['message' => 'Credenciales inválidas'], 401);
            }

            // Verifica hash en columna password_hash
            if (!\Illuminate\Support\Facades\Hash::check($data['pass'], $usuario->password_hash)) {
                return response()->json(['message' => 'Credenciales inválidas'], 401);
            }

            // Crea token de sesión simple guardado en cache
            $token = \Illuminate\Support\Str::random(64);
            $ttl   = $request->boolean('remember') ? now()->addDays(7) : now()->addHours(8);
            \Illuminate\Support\Facades\Cache::put('session_'.$token, $usuario->id, $ttl);

            // Cookie de sesión
            $cookie = cookie(
                name:     'session',
                value:    $token,
                minutes:  $ttl->diffInMinutes(now()),
                path:     '/',
                domain:   null,
                secure:   false,   // true en producción https
                httpOnly: true,
                raw:      false,
                sameSite: 'Lax'
            );

            // Nombre y rol según tu esquema
            $nombre = trim(($usuario->persona->first_name ?? '').' '.($usuario->persona->last_name ?? ''));
            $rol    = \Illuminate\Support\Facades\DB::table('roles')->where('id', $usuario->rol_id)->value('rol');

            return response()->json([
                'ok'   => true,
                'user' => [
                    'id'       => $usuario->id,
                    'username' => $usuario->username,
                    'nombre'   => $nombre,
                    'rol'      => $rol,
                ],
            ])->cookie($cookie);

        } catch (\Throwable $e) {
            // Log para depurar si volviera a pasar algo
            \Log::error('LOGIN_ERROR', ['msg' => $e->getMessage(), 'trace' => $e->getTraceAsString()]);
            return response()->json(['message' => 'Error en login'], 500);
        }
    }



    public function logout(Request $request)
    {
        $token = $request->cookie('session');
        if ($token) {
            Cache::forget('session_'.$token);
        }
        return response()->json(['ok' => true])
            ->cookie(
                name: 'session', value: '', minutes: -1,
                path: '/', domain: null, secure: false, httpOnly: true, raw: false, sameSite: 'Lax'
            )
            ->withHeaders([
                'Access-Control-Allow-Origin'      => 'http://localhost:3000',
                'Access-Control-Allow-Credentials' => 'true',
            ]);

    }

    public function me(Request $request)
    {
        // Si usas el middleware cookie.session, intenta leerlo:
        $usuario = $request->attributes->get('auth_user');

        if (!$usuario) {
            // Fallback: leer token de cookie y buscar en cache
            $token = $request->cookie('session');
            if ($token) {
                $uid = \Illuminate\Support\Facades\Cache::get('session_'.$token);
                if ($uid) {
                    $usuario = \App\Models\Usuario::with('persona')->find($uid);
                }
            }
        }

        if (!$usuario) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        // Traer el nombre del rol (tabla 'roles', columna 'rol')
        $rolName = \Illuminate\Support\Facades\DB::table('roles')
            ->where('id', $usuario->rol_id)
            ->value('rol');

        return response()->json([
            'id'       => $usuario->id,
            'username' => $usuario->username,
            'nombre'   => trim(($usuario->persona->first_name ?? '').' '.($usuario->persona->last_name ?? '')),
            'rol'      => $rolName,
        ]);
    }

}
