<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Persona extends Model
{
    protected $table = 'personas';
    public $timestamps = false;

    protected $fillable = [
        'tipo_documento_id','first_name','last_name','document','gender',
        'birthdate','nivel_universitario','estado_civil','profesion',
        'direccion','status',
    ];
}
