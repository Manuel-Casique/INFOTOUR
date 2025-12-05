<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChequeoInsumoDetalle extends Model
{
    protected $table = 'chequeos_insumos_detalles';
    public $timestamps = false;

    protected $fillable = [
        'chequeo_id',
        'insumo_id',
        'cantidad',
    ];

    public function chequeo()
    {
        return $this->belongsTo(Chequeo::class, 'chequeo_id');
    }

    public function insumo()
    {
        return $this->belongsTo(Insumo::class, 'insumo_id');
    }
}
