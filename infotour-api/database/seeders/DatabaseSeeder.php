<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            TipoDocumentoSeeder::class,
            TipoPacienteSeeder::class,
            TipoChequeoSeeder::class,
            GerenciaDepartamentoSeeder::class,
            InsumoSeeder::class,
            RoleSeeder::class,
            UserSeeder::class,
        ]);
    }
}
