<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DepartamentosSeeder extends Seeder
{
    public function run()
    {
        // Limpiar departamentos existentes para evitar duplicados
        DB::table('departamento')->delete();
        
        // Obtener ID de gerencia
        $gerenciaId = DB::table('gerencia')->value('id');
        if (!$gerenciaId) {
            $this->command->error('❌ No existe ninguna gerencia. Ejecútala primero.');
            return;
        }

        // Exactamente 10 departamentos únicos y diferentes
        $departamentos = [
            'Administración',
            'Recursos Humanos',
            'Contabilidad',
            'Operaciones', 
            'Mantenimiento',
            'Cocina',
            'Limpieza',
            'Seguridad',
            'Recepción',
            'Servicio Médico',
        ];

        $this->command->info('🏢 Creando ' . count($departamentos) . ' departamentos únicos...');

        foreach ($departamentos as $depto) {
            DB::table('departamento')->insert([
                'gerencia_id' => $gerenciaId,
                'nombre_departamento' => $depto,
                'fecha_creacion' => now()->format('Y-m-d'),
                'status' => 1,
            ]);
        }

        $this->command->info('✅ ' . count($departamentos) . ' departamentos creados correctamente');
    }
}
