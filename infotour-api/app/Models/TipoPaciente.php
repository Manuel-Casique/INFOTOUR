<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TipoPaciente extends Model
{
    protected $table = 'tipos_pacientes';

    public $timestamps = false;

    protected $fillable = ['tipo', 'status'];

    protected $casts = ['status' => 'boolean'];

    public function pacientes()
    {
        return $this->hasMany(Paciente::class, 'tipo_paciente_id');
    }

    public function camposTipos()
    {
        return $this->hasMany(CampoTipo::class, 'tipo_paciente_id');
    }
}
