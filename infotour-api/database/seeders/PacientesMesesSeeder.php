<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class PacientesMesesSeeder extends Seeder
{
    public function run()
    {
        // Obtener IDs necesarios
        $departamentos = DB::table('departamento')->pluck('id')->toArray();
        $tiposDocumento = DB::table('tipo_documento')->pluck('id')->toArray();
        $tiposPaciente = DB::table('tipos_pacientes')->pluck('id')->toArray();
        
        if (empty($departamentos) || empty($tiposDocumento) || empty($tiposPaciente)) {
            $this->command->error('Faltan datos base');
            return;
        }

        $profesionalId = DB::table('users')->where('role_id', 1)->value('id');
        if (!$profesionalId) {
            $this->command->error('No se encontró un usuario administrador');
            return;
        }

        // Definir pacientes para diferentes meses
        $pacientesPorMes = [
            // Marzo 2024
            [
                'mes' => '2024-03',
                'pacientes' => [
                    ['nombre' => 'Roberto', 'apellido' => 'Pérez', 'documento' => '15234567', 'genero' => 'M', 'tipo' => 1],
                    ['nombre' => 'Sofía', 'apellido' => 'Morales', 'documento' => '15345678', 'genero' => 'F', 'tipo' => 2],
                    ['nombre' => 'Diego', 'apellido' => 'Vargas', 'documento' => '15456789', 'genero' => 'M', 'tipo' => 1],
                    ['nombre' => 'Valentina', 'apellido' => 'Ruiz', 'documento' => '15567890', 'genero' => 'F', 'tipo' => 3],
                    ['nombre' => 'Andrés', 'apellido' => 'Castro', 'documento' => '15678901', 'genero' => 'M', 'tipo' => 4],
                ]
            ],
            // Agosto 2024
            [
                'mes' => '2024-08',
                'pacientes' => [
                    ['nombre' => 'Gabriela', 'apellido' => 'Mendoza', 'documento' => '16234567', 'genero' => 'F', 'tipo' => 1],
                    ['nombre' => 'Fernando', 'apellido' => 'Ortiz', 'documento' => '16345678', 'genero' => 'M', 'tipo' => 2],
                    ['nombre' => 'Camila', 'apellido' => 'Reyes', 'documento' => '16456789', 'genero' => 'F', 'tipo' => 1],
                    ['nombre' => 'Sebastián', 'apellido' => 'Jiménez', 'documento' => '16567890', 'genero' => 'M', 'tipo' => 3],
                    ['nombre' => 'Daniela', 'apellido' => 'Navarro', 'documento' => '16678901', 'genero' => 'F', 'tipo' => 2],
                ]
            ],
            // Octubre 2024
            [
                'mes' => '2024-10',
                'pacientes' => [
                    ['nombre' => 'Alejandro', 'apellido' => 'Silva', 'documento' => '17234567', 'genero' => 'M', 'tipo' => 1],
                    ['nombre' => 'Natalia', 'apellido' => 'Romero', 'documento' => '17345678', 'genero' => 'F', 'tipo' => 4],
                    ['nombre' => 'Mateo', 'apellido' => 'Gutiérrez', 'documento' => '17456789', 'genero' => 'M', 'tipo' => 2],
                    ['nombre' => 'Victoria', 'apellido' => 'Medina', 'documento' => '17567890', 'genero' => 'F', 'tipo' => 1],
                    ['nombre' => 'Nicolás', 'apellido' => 'Aguilar', 'documento' => '17678901', 'genero' => 'M', 'tipo' => 3],
                ]
            ],
        ];

        $diagnosticos = [
            'Cefalea tensional',
            'Dolor abdominal agudo',
            'Gripe estacional',
            'Hipertensión arterial',
            'Lumbalgia',
            'Gastritis aguda',
            'Faringitis viral',
            'Dermatitis de contacto',
            'Esguince de tobillo grado I',
            'Conjuntivitis alérgica',
            'Rinitis alérgica',
            'Bronquitis aguda',
            'Dolor muscular',
            'Ansiedad',
            'Insomnio',
        ];

        $tratamientos = [
            'Reposo y analgésicos',
            'Hidratación y antipiréticos',
            'Antibióticos según indicación',
            'Antihipertensivos',
            'Antiinflamatorios y fisioterapia',
            'Protector gástrico',
            'Analgésicos y reposo vocal',
            'Crema tópica y evitar alérgeno',
            'Inmovilización y hielo',
            'Colirio antihistamínico',
        ];

        $totalCreados = 0;

        foreach ($pacientesPorMes as $grupo) {
            $mes = $grupo['mes'];
            
            foreach ($grupo['pacientes'] as $p) {
                // Crear persona
                $personaId = DB::table('personas')->insertGetId([
                    'tipo_documento_id' => $tiposDocumento[0],
                    'first_name' => $p['nombre'],
                    'last_name' => $p['apellido'],
                    'document' => $p['documento'],
                    'gender' => $p['genero'],
                    'birthdate' => Carbon::now()->subYears(rand(25, 60))->format('Y-m-d'),
                    'profesion' => ['Empleado', 'Técnico', 'Profesional', 'Estudiante'][rand(0, 3)],
                    'nivel_universitario' => ['Secundaria', 'Técnico', 'Universitario', 'Postgrado'][rand(0, 3)],
                    'estado_civil' => ['Soltero', 'Casado', 'Divorciado', 'Viudo'][rand(0, 3)],
                    'direccion' => 'Dirección ' . $p['nombre'] . ' ' . $p['apellido'],
                    'status' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Crear paciente
                $pacienteId = DB::table('pacientes')->insertGetId([
                    'persona_id' => $personaId,
                    'tipo_paciente_id' => $p['tipo'],
                    'departamento_id' => $departamentos[rand(0, count($departamentos) - 1)],
                    'status' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Crear 1-3 consultas en ese mes
                $numConsultas = rand(1, 3);
                for ($i = 0; $i < $numConsultas; $i++) {
                    // Fecha aleatoria dentro del mes especificado
                    $year = substr($mes, 0, 4);
                    $month = substr($mes, 5, 2);
                    $diasEnMes = Carbon::create($year, $month, 1)->daysInMonth;
                    $dia = rand(1, $diasEnMes);
                    
                    $fechaConsulta = Carbon::create($year, $month, $dia)
                        ->setTime(rand(8, 16), rand(0, 59));

                    $chequeoId = DB::table('chequeos')->insertGetId([
                        'paciente_id' => $pacienteId,
                        'profesional_id' => $profesionalId,
                        'fecha_hora' => $fechaConsulta,
                        'tipo_chequeo_id' => 1,
                        'status' => 'activo',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);

                    // Agregar detalle
                    DB::table('chequeos_comunes_detalles')->insert([
                        'chequeo_id' => $chequeoId,
                        'causa' => 'Consulta médica',
                        'descripcion' => $diagnosticos[rand(0, count($diagnosticos) - 1)],
                        'tratamiento' => $tratamientos[rand(0, count($tratamientos) - 1)],
                        'status' => 'activo',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
                
                $totalCreados++;
            }
        }

        $this->command->info("✅ Se crearon $totalCreados pacientes con consultas en diferentes meses (Marzo, Agosto, Octubre 2024)");
    }
}
