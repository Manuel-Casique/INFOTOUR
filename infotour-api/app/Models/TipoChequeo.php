<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TipoChequeo extends Model
{
    protected $table = 'tipos_chequeos';

    public $timestamps = false;

    protected $fillable = ['tipo_chequeo', 'es_especial', 'status'];

    protected $casts = [
        'es_especial' => 'boolean',
        'status'      => 'boolean',
    ];

    public function chequeos()
    {
        return $this->hasMany(Chequeo::class);
    }
}
