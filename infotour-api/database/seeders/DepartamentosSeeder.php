<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DepartamentosSeeder extends Seeder
{
    public function run()
    {
        // Obtener ID de gerencia (asumiendo que existe al menos una)
        $gerenciaId = DB::table('gerencia')->value('id');
        if (!$gerenciaId) {
            $this->command->error('No existe ninguna gerencia. Crea una primero.');
            return;
        }

        $departamentos = [
            'Sistemas',
            'Servicio Médico',
            'Recursos Humanos',
            'Contabilidad',
            'Administración',
            'Operaciones',
            'Mantenimiento',
            'Recepción',
            'Cocina',
            'Limpieza',
            'Seguridad',
            'Almacén',
            'Compras',
            'Ventas',
            'Marketing',
        ];

        foreach ($departamentos as $depto) {
            // Verificar si ya existe
            $existe = DB::table('departamento')
                ->where('nombre_departamento', $depto)
                ->exists();

            if (!$existe) {
                DB::table('departamento')->insert([
                    'gerencia_id' => $gerenciaId,
                    'nombre_departamento' => $depto,
                    'fecha_creacion' => now()->format('Y-m-d'),
                    'status' => 1,
                ]);
            }
        }

        $this->command->info('✅ Departamentos creados/actualizados correctamente');
    }
}
