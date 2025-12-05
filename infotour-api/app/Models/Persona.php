<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Persona extends Model
{
    protected $table = 'personas';

    protected $fillable = [
        'tipo_documento_id',
        'first_name',
        'last_name',
        'document',
        'gender',
        'birthdate',
        'nivel_universitario', // (mantengo el nombre del diagrama)
        'estado_civil',
        'profesion',
        'direccion',
        'status',
    ];

    protected $casts = [
        'birthdate' => 'date',
        'status'    => 'boolean',
    ];

        public function tipoDocumento()
    {
        return $this->belongsTo(TipoDocumento::class, 'tipo_documento_id');
    }


    public function paciente()
    {
        return $this->hasOne(Paciente::class);
    }
}
