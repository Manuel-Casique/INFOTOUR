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

        // Solo crear la gerencia base
        // Los departamentos se crean en DepartamentosSeeder para evitar duplicados
        DB::table('gerencia')->insertOrIgnore([
            'nombre_gerencia' => 'Gerencia General',
            'fecha_creacion'  => $today,
            'status'          => 1,
        ]);

        $this->command->info('✅ Gerencia creada');
    }
}
