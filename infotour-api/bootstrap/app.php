<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Foundation\Configuration\Exceptions;
use App\Http\Middleware\CorsHeaders;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->append(CorsHeaders::class);
        
        // Para APIs, no redirigir a login, sino retornar JSON
        $middleware->redirectGuestsTo(function (Request $request) {
            if ($request->expectsJson()) {
                return null; // No redirigir, dejar que falle con 401
            }
            return route('login'); // Solo si existe la ruta
        });
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })
    ->create();