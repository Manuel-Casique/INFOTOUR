<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

// Controladores
use App\Http\Controllers\Api\PacienteController;
use App\Http\Controllers\Api\InsumoController;
use App\Http\Controllers\Api\ChequeoController;
use App\Http\Controllers\Api\ReporteController;
use App\Http\Controllers\Api\MovimientoInsumoController;
use App\Http\Controllers\Api\SoporteController;

// Modelos
use App\Models\User;

/*
|--------------------------------------------------------------------------
| 🌐 API Routes — INFOTOUR (Laravel 12)
|--------------------------------------------------------------------------
| Todas estas rutas se cargan automáticamente con prefijo /api
|--------------------------------------------------------------------------
*/

// =========================
// 🩺 PING
// =========================
Route::get('/ping', fn () => response()->json([
    'ok'   => true,
    'time' => now(),
]));

// =========================
// 🔐 LOGIN (PÚBLICO)
// =========================
Route::post('/login', function (Request $r) {

    $username = $r->input('username');
    $password = $r->input('password');

    if (!$username || !$password) {
        return response()->json(['message' => 'username y password son requeridos'], 422);
    }

    /** @var User|null $user */
    $user = User::where('username', $username)->first();

    if (!$user || !Hash::check($password, $user->password)) {
        return response()->json(['message' => 'Credenciales inválidas'], 401);
    }

    $token = $user->createToken('infotour')->plainTextToken;

    return response()->json([
        'token'   => $token,
        'usuario' => [
            'id'       => $user->id,
            'username' => $user->username,
            'name'     => $user->name,
            'status'   => $user->status ?? 1,
        ],
    ]);
});


// =====================================================================
// 🔐 RUTAS PRIVADAS (AUTH SANCTUM) — PROTEGIDAS
// =====================================================================
Route::middleware('auth:sanctum')->group(function () {

    // =============================
    // Información del usuario
    // =============================
    Route::get('/me', fn (Request $r) => $r->user());

    Route::post('/logout', fn (Request $r) =>
        tap($r->user()->currentAccessToken())->delete()
    );

    // =============================
    // 👥 PACIENTES
    // =============================
    Route::get('/pacientes', [PacienteController::class, 'index']);
    Route::get('/pacientes/select', [PacienteController::class, 'select']);
    Route::post('/pacientes', [PacienteController::class, 'store']);
    Route::get('/pacientes/{id}', [PacienteController::class, 'show']);
    Route::put('/pacientes/{id}', [PacienteController::class, 'update']);
    Route::delete('/pacientes/{id}', [PacienteController::class, 'destroy']);

    // =============================
    // 🩺 CHEQUEOS
    // =============================
    Route::get('/chequeos', [ChequeoController::class, 'index']);
    Route::get('/chequeos/{id}', [ChequeoController::class, 'show']);
    Route::post('/chequeos', [ChequeoController::class, 'store']);
    Route::put('/chequeos/{id}', [ChequeoController::class, 'update']);
    Route::delete('/chequeos/{id}', [ChequeoController::class, 'destroy']);
    Route::get('/pacientes/{id}/historial', [ChequeoController::class, 'historial']);

    // =============================
    // 💊 INSUMOS
    // =============================
    Route::get('/insumos', [InsumoController::class, 'index']);
    Route::get('/insumos/all', [InsumoController::class, 'all']);
    Route::get('/insumos/{id}', [InsumoController::class, 'show']);
    Route::post('/insumos', [InsumoController::class, 'store']);
    Route::put('/insumos/{id}', [InsumoController::class, 'update']);
    Route::delete('/insumos/{id}', [InsumoController::class, 'destroy']);

    // Movimientos de insumos (historial)
    Route::get('/movimientos-insumos', [MovimientoInsumoController::class, 'index']);
    Route::get('/movimientos-insumos/insumo/{id}', [MovimientoInsumoController::class, 'porInsumo']);

    // =============================
    // 📄 CATÁLOGOS
    // =============================
    Route::get('/tipos-documento', function () {
        return \App\Models\TipoDocumento::query()
            ->where('status', 1)
            ->orderBy('tipo')
            ->get(['id', 'tipo']);
    });

    Route::get('/departamentos', function () {
        return DB::table('departamento')
            ->where('status', 1)
            ->orderBy('nombre_departamento')
            ->get(['id', 'nombre_departamento as nombre']);
    });

    // =============================
    // 📊 REPORTES
    // =============================
    Route::get('/reportes/morbilidad', [ReporteController::class, 'morbilidad']);
    Route::get('/reportes/estadisticas', [ReporteController::class, 'estadisticas']);
    Route::get('/reportes/insumos', [ReporteController::class, 'consumoInsumos']);

    // =============================
    // 🛠️ SOPORTE
    // =============================
    Route::post('/soporte/respaldo', [SoporteController::class, 'crearRespaldo']);
    Route::get('/soporte/respaldos', [SoporteController::class, 'listarRespaldos']);
    Route::get('/soporte/respaldos/{filename}', [SoporteController::class, 'descargarRespaldo']);

    // =============================
    // 👤 PERFIL
    // =============================
    Route::put('/perfil', function (Request $request) {
        $user = $request->user();
        
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'username' => 'sometimes|string|max:50|unique:users,username,' . $user->id,
            'password' => 'sometimes|string|min:6',
        ]);
        
        if (isset($validated['name'])) {
            $user->name = $validated['name'];
        }
        
        if (isset($validated['username'])) {
            $user->username = $validated['username'];
        }
        
        if (isset($validated['password'])) {
            $user->password = Hash::make($validated['password']);
        }
        
        $user->save();
        
        return response()->json([
            'message' => 'Perfil actualizado correctamente',
            'usuario' => [
                'id' => $user->id,
                'name' => $user->name,
                'username' => $user->username,
            ],
        ]);
    });

});
