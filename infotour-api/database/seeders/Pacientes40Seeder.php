<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class Pacientes40Seeder extends Seeder
{
    public function run()
    {
        $this->command->info('🗑️  Eliminando registros anteriores...');
        
        // Eliminar en orden correcto (respetando foreign keys)
        DB::table('chequeo_insumos')->delete();
        DB::table('chequeos_comunes_detalles')->delete();
        DB::table('chequeos_especiales_detalles')->delete();
        DB::table('chequeos')->delete();
        DB::table('campos')->delete();
        DB::table('pacientes')->delete();
        DB::table('personas')->delete();
        
        $this->command->info('✅ Registros eliminados');
        $this->command->info('📝 Creando 40 nuevos pacientes...');
        
        // Obtener IDs necesarios
        $departamentos = DB::table('departamento')->pluck('id')->toArray();
        $tiposDocumento = DB::table('tipo_documento')->pluck('id')->toArray();
        $profesionalId = DB::table('users')->where('role_id', 1)->value('id');
        
        if (empty($departamentos) || empty($tiposDocumento) || !$profesionalId) {
            $this->command->error('Faltan datos base');
            return;
        }

        // Tipos de paciente: 1=Empleado, 2=Huesped, 3=Pasante, 4=Externo
        $distribucion = [
            1 => 8,  // 8 Empleados
            2 => 15, // 15 Huéspedes
            3 => 15, // 15 Pasantes
            4 => 2,  // 2 Externos
        ];

        $nombres = [
            'M' => ['Carlos', 'José', 'Luis', 'Miguel', 'Pedro', 'Diego', 'Fernando', 'Andrés', 'Roberto', 'Javier', 
                    'Alejandro', 'Sebastián', 'Mateo', 'Nicolás', 'Daniel', 'Gabriel', 'Ricardo', 'Alberto', 'Eduardo', 'Francisco'],
            'F' => ['María', 'Ana', 'Carmen', 'Laura', 'Isabel', 'Sofía', 'Valentina', 'Gabriela', 'Camila', 'Daniela',
                    'Natalia', 'Victoria', 'Andrea', 'Paula', 'Lucía', 'Elena', 'Patricia', 'Mónica', 'Sandra', 'Beatriz']
        ];

        $apellidos = ['García', 'Rodríguez', 'Martínez', 'López', 'González', 'Hernández', 'Pérez', 'Sánchez', 
                      'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez', 'Díaz', 'Cruz', 'Morales', 'Reyes', 
                      'Gutiérrez', 'Ortiz', 'Mendoza', 'Silva', 'Castro', 'Vargas', 'Romero', 'Ruiz', 'Jiménez',
                      'Medina', 'Aguilar', 'Navarro', 'Vega', 'Ramos', 'Gil', 'Serrano', 'Blanco', 'Molina'];

        $diagnosticos = [
            'Cefalea tensional', 'Dolor abdominal', 'Gripe común', 'Hipertensión arterial', 'Lumbalgia',
            'Gastritis aguda', 'Faringitis viral', 'Dermatitis de contacto', 'Esguince de tobillo',
            'Conjuntivitis alérgica', 'Rinitis alérgica', 'Bronquitis aguda', 'Dolor muscular',
            'Ansiedad', 'Insomnio', 'Migraña', 'Dolor de espalda', 'Resfriado común', 'Alergia estacional',
            'Fatiga crónica'
        ];

        $tratamientos = [
            'Reposo y analgésicos', 'Hidratación y antipiréticos', 'Antibióticos según indicación',
            'Antihipertensivos', 'Antiinflamatorios y fisioterapia', 'Protector gástrico',
            'Analgésicos y reposo vocal', 'Crema tópica', 'Inmovilización y hielo',
            'Colirio antihistamínico', 'Descongestionantes', 'Broncodilatadores',
            'Relajantes musculares', 'Ansiolíticos', 'Inductores del sueño'
        ];

        $contadorPacientes = 0;
        $contadorConsultas = 0;
        $documentoBase = 20000000;

        foreach ($distribucion as $tipoPaciente => $cantidad) {
            for ($i = 0; $i < $cantidad; $i++) {
                $genero = rand(0, 1) ? 'M' : 'F';
                $nombre = $nombres[$genero][array_rand($nombres[$genero])];
                $apellido = $apellidos[array_rand($apellidos)];
                $documento = (string)($documentoBase + $contadorPacientes);

                // Crear persona
                $personaId = DB::table('personas')->insertGetId([
                    'tipo_documento_id' => $tiposDocumento[0],
                    'first_name' => $nombre,
                    'last_name' => $apellido,
                    'document' => $documento,
                    'gender' => $genero,
                    'birthdate' => Carbon::now()->subYears(rand(20, 65))->format('Y-m-d'),
                    'profesion' => ['Empleado', 'Técnico', 'Profesional', 'Estudiante', 'Otro'][rand(0, 4)],
                    'nivel_universitario' => ['Secundaria', 'Técnico', 'Universitario', 'Postgrado'][rand(0, 3)],
                    'estado_civil' => ['Soltero', 'Casado', 'Divorciado', 'Viudo'][rand(0, 3)],
                    'direccion' => 'Dirección ' . $nombre . ' ' . $apellido,
                    'status' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Crear paciente con departamento aleatorio
                $pacienteId = DB::table('pacientes')->insertGetId([
                    'persona_id' => $personaId,
                    'tipo_paciente_id' => $tipoPaciente,
                    'departamento_id' => $departamentos[array_rand($departamentos)],
                    'status' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Crear 1-3 consultas en los últimos 90 días
                $numConsultas = rand(1, 3);
                for ($j = 0; $j < $numConsultas; $j++) {
                    // Fecha aleatoria en los últimos 90 días
                    $diasAtras = rand(0, 89);
                    $fechaConsulta = Carbon::now()->subDays($diasAtras)->setTime(rand(8, 17), rand(0, 59));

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
                        'descripcion' => $diagnosticos[array_rand($diagnosticos)],
                        'tratamiento' => $tratamientos[array_rand($tratamientos)],
                        'status' => 'activo',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);

                    $contadorConsultas++;
                }

                $contadorPacientes++;
            }
        }

        $this->command->info("✅ Se crearon $contadorPacientes pacientes:");
        $this->command->info("   - 8 Empleados");
        $this->command->info("   - 15 Huéspedes");
        $this->command->info("   - 15 Pasantes");
        $this->command->info("   - 2 Externos");
        $this->command->info("📊 Total de consultas: $contadorConsultas");
        $this->command->info("📅 Distribuidas en los últimos 90 días");
        $this->command->info("🏢 Repartidos en todos los departamentos");
    }
}
