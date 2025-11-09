<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable; // <- IMPORTANTE
use Illuminate\Notifications\Notifiable;

class Usuario extends Authenticatable
{
    use Notifiable;

    protected $table = 'usuarios';
    public $timestamps = false;

    protected $fillable = [
        'persona_id',
        'username',
        'password_hash',
        'rol_id',
        'status',
    ];

    protected $hidden = [
        'password_hash',
    ];

    // Laravel necesita saber cuál es el "password" real
    public function getAuthPasswordName()
    {
        return 'password_hash';
    }

    public function getAuthPassword()
    {
        return $this->password_hash;
    }

    public function persona()
    {
        return $this->belongsTo(Persona::class, 'persona_id');
    }
}
