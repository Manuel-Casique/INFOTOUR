<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampoTipo extends Model
{
    protected $table = 'campos_tipos';

    public $timestamps = false;

    protected $fillable = [
        'tipo_paciente_id',   // FK a tipos_pacientes.id
        'nombre_campo',
        'tipo_campo',         // varchar(50)
        'status',
    ];

    protected $casts = ['status' => 'boolean'];

    public function tipoPaciente()
    {
        return $this->belongsTo(TipoPaciente::class, 'tipo_paciente_id');
    }

    public function campos()
    {
        return $this->hasMany(Campo::class, 'campo_tipo_id');
    }
}
