<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Paciente extends Model
{
    protected $table = 'pacientes';

    protected $fillable = [
        'persona_id',
        'tipo_paciente_id',
        'departamento_id', // nullable en tu diagrama
        'status',
    ];

    protected $casts = ['status' => 'boolean'];

    public function persona()
    {
        return $this->belongsTo(Persona::class);
    }

    public function tipoPaciente()
    {
        return $this->belongsTo(TipoPaciente::class, 'tipo_paciente_id');
    }

    public function departamento()
    {
        return $this->belongsTo(Departamento::class);
    }

    public function chequeos()
    {
        return $this->hasMany(Chequeo::class);
    }

    public function campos()
    {
        return $this->hasMany(Campo::class);
    }
}
