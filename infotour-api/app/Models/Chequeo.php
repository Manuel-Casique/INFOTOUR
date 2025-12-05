<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Chequeo extends Model
{
    protected $table = 'chequeos';

    protected $fillable = [
        'paciente_id',
        'profesional_id',
        'tipo_chequeo_id',
        'fecha_hora',
        'status',
    ];

    protected $casts = [
        'fecha_hora' => 'datetime',
    ];

    public function paciente(): BelongsTo
    {
        return $this->belongsTo(Paciente::class);
    }

        public function profesional()
    {
        return $this->belongsTo(User::class, 'profesional_id');
    }

    public function tipoChequeo(): BelongsTo
    {
        return $this->belongsTo(TipoChequeo::class, 'tipo_chequeo_id');
    }

    public function detalleComun(): HasOne
    {
        return $this->hasOne(ChequeoComunDetalle::class, 'chequeo_id');
    }

    public function detalleEspecial(): HasOne
    {
        return $this->hasOne(ChequeoEspecialDetalle::class, 'chequeo_id');
    }

        public function insumos()
    {
        return $this->hasMany(ChequeoInsumo::class, 'chequeo_id');
    }

}