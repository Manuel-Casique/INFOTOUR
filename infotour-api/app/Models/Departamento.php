<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Departamento extends Model
{
    protected $table = 'departamento';

    public $timestamps = true;

    protected $fillable = ['gerencia_id', 'nombre_departamento', 'fecha_creacion', 'status'];

    protected $casts = [
        'fecha_creacion' => 'date',
        'status'         => 'boolean',
    ];

    public function gerencia()
    {
        return $this->belongsTo(Gerencia::class);
    }

    public function pacientes()
    {
        return $this->hasMany(Paciente::class);
    }
}
