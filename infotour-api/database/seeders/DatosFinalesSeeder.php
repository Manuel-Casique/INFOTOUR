<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DatosFinalesSeeder extends Seeder
{
    public function run()
    {
        $this->command->info('🗑️  Eliminando todos los registros...');
        
        // Eliminar en orden correcto (respetando foreign keys)
        DB::table('chequeo_insumos')->delete();
        DB::table('chequeos_comunes_detalles')->delete();
        DB::table('chequeos_especiales_detalles')->delete();
        DB::table('chequeos')->delete();
        DB::table('campos')->delete();
        DB::table('pacientes')->delete();
        DB::table('personas')->delete();
        DB::table('insumos')->delete();
        
        $this->command->info('✅ Registros eliminados');
        
        // ==========================================
        // CREAR 12 INSUMOS
        // ==========================================
        $this->command->info('📦 Creando 12 insumos...');
        
        $insumos = [
            ['nombre' => 'Paracetamol 500mg', 'descripcion' => 'Tabletas analgésicas', 'cantidad' => 150],
            ['nombre' => 'Ibuprofeno 400mg', 'descripcion' => 'Antiinflamatorio', 'cantidad' => 120],
            ['nombre' => 'Amoxicilina 500mg', 'descripcion' => 'Antibiótico', 'cantidad' => 80],
            ['nombre' => 'Omeprazol 20mg', 'descripcion' => 'Protector gástrico', 'cantidad' => 100],
            ['nombre' => 'Loratadina 10mg', 'descripcion' => 'Antihistamínico', 'cantidad' => 90],
            ['nombre' => 'Alcohol 70%', 'descripcion' => 'Desinfectante 500ml', 'cantidad' => 45],
            ['nombre' => 'Gasas estériles', 'descripcion' => 'Paquete x10 unidades', 'cantidad' => 60],
            ['nombre' => 'Guantes descartables', 'descripcion' => 'Caja x100 unidades', 'cantidad' => 25],
            ['nombre' => 'Jeringas 5ml', 'descripcion' => 'Descartables', 'cantidad' => 3], // CRÍTICO
            ['nombre' => 'Termómetros digitales', 'descripcion' => 'Uso médico', 'cantidad' => 2], // CRÍTICO
            ['nombre' => 'Vendas elásticas', 'descripcion' => '10cm x 4.5m', 'cantidad' => 0], // AGOTADO
            ['nombre' => 'Suero fisiológico', 'descripcion' => 'Solución 500ml', 'cantidad' => 70],
        ];

        $insumosIds = [];
        foreach ($insumos as $insumo) {
            $id = DB::table('insumos')->insertGetId([
                'nombre' => $insumo['nombre'],
                'descripcion' => $insumo['descripcion'],
                'cantidad_actual' => $insumo['cantidad'],
                'status' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            $insumosIds[] = $id;
        }

        $this->command->info('✅ 12 insumos creados');
        
        // ==========================================
        // OBTENER IDS NECESARIOS
        // ==========================================
        $departamentos = DB::table('departamento')->pluck('id')->toArray();
        $tiposDocumento = DB::table('tipo_documento')->pluck('id')->toArray();
        $profesionalId = DB::table('users')->where('role_id', 1)->value('id');
        
        if (empty($departamentos) || empty($tiposDocumento) || !$profesionalId) {
            $this->command->error('Faltan datos base (departamentos, tipos de documento o usuario profesional)');
            return;
        }

        // ==========================================
        // CREAR 50 PACIENTES CON CONSULTAS E INSUMOS
        // ==========================================
        $this->command->info('📝 Creando 50 pacientes con consultas e insumos...');
        
        // Distribución de tipos de paciente
        $tiposPaciente = [
            1 => 12, // 12 Empleados
            2 => 18, // 18 Huéspedes
            3 => 15, // 15 Pasantes
            4 => 5,  // 5 Externos
        ];

        $nombres = [
            'M' => ['Carlos', 'José', 'Luis', 'Miguel', 'Pedro', 'Diego', 'Fernando', 'Andrés', 'Roberto', 'Javier', 
                    'Alejandro', 'Sebastián', 'Mateo', 'Nicolás', 'Daniel', 'Gabriel', 'Ricardo', 'Alberto', 'Eduardo', 'Francisco',
                    'Manuel', 'Antonio', 'Raúl', 'Sergio', 'Óscar', 'Iván', 'Jorge', 'Pablo', 'Héctor', 'Marcos'],
            'F' => ['María', 'Ana', 'Carmen', 'Laura', 'Isabel', 'Sofía', 'Valentina', 'Gabriela', 'Camila', 'Daniela',
                    'Natalia', 'Victoria', 'Andrea', 'Paula', 'Lucía', 'Elena', 'Patricia', 'Mónica', 'Sandra', 'Beatriz',
                    'Rosa', 'Teresa', 'Silvia', 'Marta', 'Cristina', 'Pilar', 'Raquel', 'Julia', 'Alicia', 'Carolina']
        ];

        $apellidos = ['García', 'Rodríguez', 'Martínez', 'López', 'González', 'Hernández', 'Pérez', 'Sánchez', 
                      'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez', 'Díaz', 'Cruz', 'Morales', 'Reyes', 
                      'Gutiérrez', 'Ortiz', 'Mendoza', 'Silva', 'Castro', 'Vargas', 'Romero', 'Ruiz', 'Jiménez',
                      'Medina', 'Aguilar', 'Navarro', 'Vega', 'Ramos', 'Gil', 'Serrano', 'Blanco', 'Molina',
                      'Delgado', 'Moreno', 'Suárez', 'Álvarez', 'Muñoz'];

        $diagnosticos = [
            'Cefalea tensional', 'Dolor abdominal', 'Gripe común', 'Hipertensión arterial', 'Lumbalgia',
            'Gastritis aguda', 'Faringitis viral', 'Dermatitis de contacto', 'Esguince de tobillo',
            'Conjuntivitis alérgica', 'Rinitis alérgica', 'Bronquitis aguda', 'Dolor muscular',
            'Ansiedad', 'Insomnio', 'Migraña', 'Dolor de espalda', 'Resfriado común', 'Alergia estacional',
            'Fatiga crónica', 'Dolor de garganta', 'Tos seca', 'Mareos', 'Náuseas', 'Fiebre'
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
        $contadorInsumos = 0;
        $documentoBase = 30000000;

        foreach ($tiposPaciente as $tipo => $cantidad) {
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
                    'birthdate' => Carbon::now()->subYears(rand(18, 70))->format('Y-m-d'),
                    'profesion' => ['Empleado', 'Técnico', 'Profesional', 'Estudiante', 'Otro'][rand(0, 4)],
                    'nivel_universitario' => ['Secundaria', 'Técnico', 'Universitario', 'Postgrado'][rand(0, 3)],
                    'estado_civil' => ['Soltero', 'Casado', 'Divorciado', 'Viudo'][rand(0, 3)],
                    'direccion' => 'Dirección ' . $nombre . ' ' . $apellido,
                    'status' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Crear paciente
                $pacienteId = DB::table('pacientes')->insertGetId([
                    'persona_id' => $personaId,
                    'tipo_paciente_id' => $tipo,
                    'departamento_id' => $departamentos[array_rand($departamentos)],
                    'status' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Crear 1-3 consultas por paciente
                $numConsultas = rand(1, 3);
                for ($j = 0; $j < $numConsultas; $j++) {
                    // Fecha aleatoria en los últimos 90 días
                    $diasAtras = rand(0, 89);
                    $fechaConsulta = Carbon::now()->subDays($diasAtras)->setTime(rand(8, 17), rand(0, 59));

                    $chequeoId = DB::table('chequeos')->insertGetId([
                        'paciente_id' => $pacienteId,
                        'profesional_id' => $profesionalId,
                        'fecha_hora' => $fechaConsulta,
                        'tipo_chequeo_id' => 1, // Consulta general
                        'status' => 'activo',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);

                    // Agregar detalle de consulta
                    DB::table('chequeos_comunes_detalles')->insert([
                        'chequeo_id' => $chequeoId,
                        'causa' => 'Consulta médica',
                        'descripcion' => $diagnosticos[array_rand($diagnosticos)],
                        'tratamiento' => $tratamientos[array_rand($tratamientos)],
                        'status' => 'activo',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);

                    // ==========================================
                    // USAR INSUMOS EN LA CONSULTA (1-4 insumos)
                    // ==========================================
                    $numInsumos = rand(1, 4);
                    $insumosUsados = array_rand(array_flip($insumosIds), min($numInsumos, count($insumosIds)));
                    
                    // Si solo se seleccionó 1, convertir a array
                    if (!is_array($insumosUsados)) {
                        $insumosUsados = [$insumosUsados];
                    }

                    foreach ($insumosUsados as $insumoId) {
                        $cantidadUsada = rand(1, 5);
                        
                        // Registrar uso de insumo en la consulta
                        DB::table('chequeo_insumos')->insert([
                            'chequeo_id' => $chequeoId,
                            'insumo_id' => $insumoId,
                            'cantidad_usada' => $cantidadUsada,
                            'created_at' => $fechaConsulta,
                            'updated_at' => $fechaConsulta,
                        ]);

                        // Actualizar stock del insumo (restar cantidad)
                        DB::table('insumos')
                            ->where('id', $insumoId)
                            ->decrement('cantidad_actual', $cantidadUsada);

                        $contadorInsumos++;
                    }

                    $contadorConsultas++;
                }

                $contadorPacientes++;
            }
        }

        $this->command->info("✅ Se crearon $contadorPacientes pacientes:");
        $this->command->info("   - 12 Empleados");
        $this->command->info("   - 18 Huéspedes");
        $this->command->info("   - 15 Pasantes");
        $this->command->info("   - 5 Externos");
        $this->command->info("📊 Total de consultas: $contadorConsultas");
        $this->command->info("💊 Total de usos de insumos: $contadorInsumos");
        $this->command->info("📅 Distribuidas en los últimos 90 días");
        $this->command->info("🏢 Repartidos en todos los departamentos");
        $this->command->info("✅ Cada consulta tiene insumos registrados");
    }
}
