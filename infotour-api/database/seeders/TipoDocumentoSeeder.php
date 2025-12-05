<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TipoDocumentoSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('tipo_documento')->insert([
            ['tipo' => 'Venezolano', 'status' => 1],
            ['tipo' => 'Extranjero', 'status' => 1],
        ]);
    }
}
