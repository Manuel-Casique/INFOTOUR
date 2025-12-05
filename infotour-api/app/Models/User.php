<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'username',   // 👈 importante
        'password',
        'role_id',    // 👈 importante
        'status',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'status'            => 'boolean',
    ];

    // Relación con Role
    public function role()
    {
        return $this->belongsTo(Role::class, 'role_id');

    }


    // Un médico/usuario puede registrar muchos chequeos
    public function chequeos()
    {
        return $this->hasMany(Chequeo::class, 'profesional_id');
    }
}