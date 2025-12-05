<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;

class Authenticate extends Middleware
{
    /**
     * Get the path the user should be redirected to when they are not authenticated.
     *
     * For API requests we return null so Laravel will return a JSON 401 response.
     * For web requests we keep the default behaviour (redirect to a login route).
     */
    protected function redirectTo($request)
    {
        // If the request expects JSON (typical for API), do not redirect.
        if ($request->expectsJson()) {
            return null;
        }

        // Otherwise, fallback to the default login route (if it exists).
        return route('login');
    }
}
