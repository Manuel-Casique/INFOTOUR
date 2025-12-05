<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TipoChequeoSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('tipos_chequeos')->insert([
            [
                'tipo_chequeo' => 'Consulta general',
                'es_especial'  => 0,
                'status'       => 1,
            ],
            [
                'tipo_chequeo' => 'Examen ocupacional',
                'es_especial'  => 1,
                'status'       => 1,
            ],
        ]);
    }
}
