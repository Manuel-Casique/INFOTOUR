<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ChequeoComunDetalle extends Model
{
    protected $table = 'chequeos_comunes_detalles';
    protected $primaryKey = 'chequeo_id';
    public $timestamps = true;

    protected $fillable = [
        'chequeo_id',
        'causa',           // motivo
        'descripcion',     // diagnostico  
        'observacion',     // tratamiento
        'status',
    ];

    public function chequeo(): BelongsTo
    {
        return $this->belongsTo(Chequeo::class, 'chequeo_id');
    }
}
