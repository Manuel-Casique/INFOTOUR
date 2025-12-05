<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class GerenciaDepartamentoSeeder extends Seeder
{
    public function run(): void
    {
        $today = Carbon::today()->toDateString();

        // Gerencia base
        $gerenciaId = DB::table('gerencia')->insertGetId([
            'nombre_gerencia' => 'Gerencia General',
            'fecha_creacion'  => $today,
            'status'          => 1,
        ]);

        // Departamentos de ejemplo
        DB::table('departamento')->insert([
            [
                'gerencia_id'        => $gerenciaId,
                'nombre_departamento'=> 'Recepción',
                'fecha_creacion'     => $today,
                'status'             => 1,
            ],
            [
                'gerencia_id'        => $gerenciaId,
                'nombre_departamento'=> 'Recursos Humanos',
                'fecha_creacion'     => $today,
                'status'             => 1,
            ],
        ]);
    }
}
