<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChequeoInsumo extends Model
{
    protected $table = 'chequeo_insumos';

    // La PK es id (por defecto en Laravel)
    protected $fillable = [
        'chequeo_id',
        'insumo_id',
        'cantidad_usada',
        'status',
    ];

    public $timestamps = true; // Timestamps habilitados para rastrear cuándo se usó el insumo

    public function chequeo()
    {
        return $this->belongsTo(Chequeo::class, 'chequeo_id');
    }

    public function insumo()
    {
        return $this->belongsTo(Insumo::class, 'insumo_id');
    }
}
