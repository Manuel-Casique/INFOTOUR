<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gerencia extends Model
{
    protected $table = 'gerencia';

    public $timestamps = false;

    protected $fillable = ['nombre_gerencia', 'fecha_creacion', 'status'];

    protected $casts = [
        'fecha_creacion' => 'date',
        'status'         => 'boolean',
    ];

    public function departamentos()
    {
        return $this->hasMany(Departamento::class);
    }
}
