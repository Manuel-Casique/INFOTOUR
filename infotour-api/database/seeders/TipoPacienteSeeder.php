<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TipoPacienteSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('tipos_pacientes')->insert([
            ['tipo' => 'Empleado', 'status' => 1],
            ['tipo' => 'Huesped',  'status' => 1],
            ['tipo' => 'Pasante',  'status' => 1],
            ['tipo' => 'Externo',  'status' => 1],
        ]);
    }
}
