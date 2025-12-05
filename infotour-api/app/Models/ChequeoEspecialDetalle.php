<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChequeoEspecialDetalle extends Model
{
    protected $table = 'chequeos_especiales_detalles';

    protected $primaryKey = 'chequeo_id';
    public $incrementing  = false;

    // IMPORTANTE: quita esto si lo tenías
    // public $timestamps = false;

    protected $fillable = [
        'chequeo_id',
        'antiguedad',
        'peso',
        'talla',
        'imc',
        'pulso',
        't_arterial',
        'fr',
        'spo2_prbpm',
        'observaciones',
        'otras_observacion',
        'conclusion',
        'recomendaciones',
    ];

    protected $casts = [
        'peso'  => 'decimal:2',
        'talla' => 'decimal:2',
        'imc'   => 'decimal:2',
        'pulso' => 'integer',
        'fr'    => 'integer',
    ];

    public function chequeo()
    {
        return $this->belongsTo(Chequeo::class, 'chequeo_id');
    }
}