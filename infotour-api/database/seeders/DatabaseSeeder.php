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
            DepartamentosSeeder::class, // Añadir más departamentos
            InsumoSeeder::class,
            RoleSeeder::class,
            UserSeeder::class,
            DatosFinalesMejoradosSeeder::class, // Genera 100 pacientes con mejor control
        ]);

        $this->command->info('');
        $this->command->info('🎉 ¡Base de datos poblada exitosamente con 100+ registros!');
        $this->command->info('');
    }
}
