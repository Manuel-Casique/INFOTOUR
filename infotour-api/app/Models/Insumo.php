<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Insumo extends Model
{
    protected $table = 'insumos';

    public $timestamps = true;

    protected $fillable = ['nombre', 'descripcion', 'cantidad_actual', 'status'];

    protected $casts = [
        'cantidad_actual' => 'integer',
        'status'          => 'boolean',
    ];

    public function chequeoInsumos()
    {
        return $this->hasMany(ChequeoInsumo::class, 'insumo_id');
    }
}
