<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

// LOGIN (POST)
Route::post('/login', function (Request $request) {
    $data = $request->validate([
        'user' => ['required', 'string'],
        'pass' => ['required', 'string'],
        'remember' => ['nullable','boolean'],
    ]);

    // intentamos con username + password_hash configurado en el modelo
    if (! Auth::attempt(['username' => $data['user'], 'password' => $data['pass']], $request->boolean('remember'))) {
        return response()->json(['message' => 'Credenciales inválidas'], 401);
    }

    $request->session()->regenerate();

    return response()->json(['ok' => true]);
});

// LOGOUT (POST)
Route::post('/logout', function (Request $request) {
    Auth::guard('web')->logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return response()->json(['ok' => true]);
});

// SESIÓN ACTUAL (GET)
Route::get('/api/me', function () {
    if (!Auth::check()) {
        return response()->json(['message' => 'No autenticado'], 401);
    }

    $u = Auth::user(); // Modelo Usuario
    $row = DB::table('usuarios as u')
        ->leftJoin('personas as p', 'p.id', '=', 'u.persona_id')
        ->leftJoin('roles as r', 'r.id', '=', 'u.rol_id')
        ->selectRaw("
            u.id,
            u.username,
            TRIM(CONCAT(COALESCE(p.first_name,''),' ',COALESCE(p.last_name,''))) as nombre,
            COALESCE(r.rol,'') as rol
        ")
        ->where('u.id', $u->id)
        ->first();

    return response()->json($row);
});
