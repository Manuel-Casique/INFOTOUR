<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Campo extends Model
{
    protected $table = 'campos';

    public $timestamps = false;

    protected $fillable = [
        'paciente_id',
        'campo_tipo_id',
        'dato',
        'status',
    ];

    protected $casts = ['status' => 'boolean'];

    public function paciente()
    {
        return $this->belongsTo(Paciente::class);
    }

    public function tipo()
    {
        return $this->belongsTo(CampoTipo::class, 'campo_tipo_id');
    }
}
