<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class InsumoSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('insumos')->insert([
            [
                'nombre'          => 'Alcohol',
                'descripcion'     => 'Alcohol etílico 70%',
                'cantidad_actual' => 50,
                'status'          => 1,
            ],
            [
                'nombre'          => 'Guantes',
                'descripcion'     => 'Guantes descartables',
                'cantidad_actual' => 200,
                'status'          => 1,
            ],
            [
                'nombre'          => 'Mascarillas',
                'descripcion'     => 'Mascarillas quirúrgicas',
                'cantidad_actual' => 150,
                'status'          => 1,
            ],
        ]);
    }
}
