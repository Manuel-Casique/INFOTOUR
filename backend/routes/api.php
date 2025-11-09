<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

Route::middleware('auth:sanctum')->get('/me', function (Request $request) {
    $u = $request->user()->load('persona');
    return [
        'id'       => $u->id,
        'username' => $u->username,
        'nombre'   => trim(($u->persona->first_name ?? '').' '.($u->persona->last_name ?? '')),
        'rol'      => \Illuminate\Support\Facades\DB::table('roles')->where('id', $u->rol_id)->value('rol'),
    ];
});
