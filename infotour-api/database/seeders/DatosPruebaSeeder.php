<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DatosPruebaSeeder extends Seeder
{
    public function run()
    {
        // Obtener IDs necesarios
        $departamentos = DB::table('departamento')->pluck('id')->toArray();
        $tiposDocumento = DB::table('tipo_documento')->pluck('id')->toArray();
        $tiposPaciente = DB::table('tipos_pacientes')->pluck('id')->toArray();
        $tiposChequeo = DB::table('tipos_chequeos')->pluck('id')->toArray();
        
        if (empty($departamentos) || empty($tiposDocumento) || empty($tiposPaciente) || empty($tiposChequeo)) {
            $this->command->error('Faltan datos base. Verifica que existan: departamento, tipo_documento, tipos_pacientes, tipos_chequeos');
            return;
        }

        // Obtener el ID del profesional (usuario admin)
        $profesionalId = DB::table('users')->where('role_id', 1)->value('id');
        if (!$profesionalId) {
            $this->command->error('No se encontró un usuario administrador');
            return;
        }

        // Crear 10 pacientes de prueba
        $pacientes = [
            ['nombre' => 'Carlos', 'apellido' => 'Rodríguez', 'documento' => '12345678', 'genero' => 'M', 'tipo' => 1], // Empleado
            ['nombre' => 'María', 'apellido' => 'González', 'documento' => '23456789', 'genero' => 'F', 'tipo' => 1],
            ['nombre' => 'José', 'apellido' => 'Martínez', 'documento' => '34567890', 'genero' => 'M', 'tipo' => 2], // Huesped
            ['nombre' => 'Ana', 'apellido' => 'López', 'documento' => '45678901', 'genero' => 'F', 'tipo' => 2],
            ['nombre' => 'Luis', 'apellido' => 'Hernández', 'documento' => '56789012', 'genero' => 'M', 'tipo' => 1],
            ['nombre' => 'Carmen', 'apellido' => 'García', 'documento' => '67890123', 'genero' => 'F', 'tipo' => 3], // Pasante
            ['nombre' => 'Pedro', 'apellido' => 'Sánchez', 'documento' => '78901234', 'genero' => 'M', 'tipo' => 3],
            ['nombre' => 'Laura', 'apellido' => 'Ramírez', 'documento' => '89012345', 'genero' => 'F', 'tipo' => 4], // Externo
            ['nombre' => 'Miguel', 'apellido' => 'Torres', 'documento' => '90123456', 'genero' => 'M', 'tipo' => 1],
            ['nombre' => 'Isabel', 'apellido' => 'Flores', 'documento' => '01234567', 'genero' => 'F', 'tipo' => 2],
        ];

        $diagnosticos = [
            'Cefalea',
            'Dolor abdominal',
            'Gripe común',
            'Hipertensión arterial',
            'Dolor lumbar',
            'Gastritis',
            'Faringitis',
            'Dermatitis',
            'Esguince de tobillo',
            'Conjuntivitis',
        ];

        foreach ($pacientes as $index => $p) {
            // Crear persona
            $personaId = DB::table('personas')->insertGetId([
                'tipo_documento_id' => $tiposDocumento[0],
                'first_name' => $p['nombre'],
                'last_name' => $p['apellido'],
                'document' => $p['documento'],
                'gender' => $p['genero'],
                'birthdate' => Carbon::now()->subYears(rand(25, 55))->format('Y-m-d'),
                'profesion' => 'Empleado',
                'nivel_universitario' => ['Secundaria', 'Técnico', 'Universitario'][rand(0, 2)],
                'estado_civil' => ['Soltero', 'Casado', 'Divorciado'][rand(0, 2)],
                'direccion' => 'Dirección de prueba ' . ($index + 1),
                'status' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            // Crear paciente con departamento
            $pacienteId = DB::table('pacientes')->insertGetId([
                'persona_id' => $personaId,
                'tipo_paciente_id' => $p['tipo'],
                'departamento_id' => $departamentos[rand(0, count($departamentos) - 1)],
                'status' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            // Crear 1-2 consultas para este paciente en esta semana
            $numConsultas = rand(1, 2);
            for ($i = 0; $i < $numConsultas; $i++) {
                // Fecha aleatoria de esta semana
                $diasAtras = rand(0, 6);
                $fechaConsulta = Carbon::now()->subDays($diasAtras)->setTime(rand(8, 16), rand(0, 59));

                $chequeoId = DB::table('chequeos')->insertGetId([
                    'paciente_id' => $pacienteId,
                    'profesional_id' => $profesionalId,
                    'fecha_hora' => $fechaConsulta,
                    'tipo_chequeo_id' => 1, // Consulta general
                    'status' => 'activo',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Agregar detalle común
                DB::table('chequeos_comunes_detalles')->insert([
                    'chequeo_id' => $chequeoId,
                    'causa' => 'Consulta de rutina',
                    'descripcion' => $diagnosticos[rand(0, count($diagnosticos) - 1)],
                    'tratamiento' => 'Reposo y medicación según indicación médica',
                    'status' => 'activo',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }

        $this->command->info('✅ Se crearon 10 pacientes con consultas de esta semana');
    }
}
