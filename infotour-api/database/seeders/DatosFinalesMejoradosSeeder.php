<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DatosFinalesMejoradosSeeder extends Seeder
{
    public function run()
    {
        $this->command->info('🗑️  Eliminando registros anteriores (excepto usuarios)...');
        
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
        // CREAR 15 INSUMOS CON STOCK REALISTA
        // ==========================================
        $this->command->info('📦 Creando insumos médicos...');
        
        $insumos = [
            ['nombre' => 'Paracetamol 500mg', 'descripcion' => 'Tabletas analgésicas', 'cantidad' => 250],
            ['nombre' => 'Ibuprofeno 400mg', 'descripcion' => 'Antiinflamatorio no esteroideo', 'cantidad' => 200],
            ['nombre' => 'Amoxicilina 500mg', 'descripcion' => 'Antibiótico de amplio espectro', 'cantidad' => 150],
            ['nombre' => 'Omeprazol 20mg', 'descripcion' => 'Inhibidor de la bomba de protones', 'cantidad' => 180],
            ['nombre' => 'Loratadina 10mg', 'descripcion' => 'Antihistamínico de segunda generación', 'cantidad' => 160],
            ['nombre' => 'Alcohol antiséptico 70%', 'descripcion' => 'Desinfectante en frasco de 500ml', 'cantidad' => 80],
            ['nombre' => 'Gasas estériles', 'descripcion' => 'Paquete de 10 unidades', 'cantidad' => 120],
            ['nombre' => 'Guantes de látex', 'descripcion' => 'Caja de 100 unidades talla M', 'cantidad' => 50],
            ['nombre' => 'Jeringas descartables 5ml', 'descripcion' => 'Con aguja 21G', 'cantidad' => 300],
            ['nombre' => 'Termómetros digitales', 'descripcion' => 'De uso oral/axilar', 'cantidad' => 25],
            ['nombre' => 'Vendas elásticas 10cm', 'descripcion' => 'Rollo de 4.5 metros', 'cantidad' => 90],
            ['nombre' => 'Suero fisiológico 0.9%', 'descripcion' => 'Solución salina 500ml', 'cantidad' => 100],
            ['nombre' => 'Tiritas adhesivas', 'descripcion' => 'Caja de 100 unidades variadas', 'cantidad' => 70],
            ['nombre' => 'Diclofenaco gel', 'descripcion' => 'Antiinflamatorio tópico 30g', 'cantidad' => 60],
            ['nombre' => 'Mascarillas quirúrgicas', 'descripcion' => 'Caja de 50 unidades desechables', 'cantidad' => 150],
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

        $this->command->info('✅ ' . count($insumos) . ' insumos creados');
        
        // ==========================================
        // OBTENER IDS NECESARIOS
        // ==========================================
        $departamentos = DB::table('departamento')->pluck('id')->toArray();
        $tiposDocumento = DB::table('tipo_documento')->pluck('id')->toArray();
        $tiposChequeo = DB::table('tipos_chequeos')->pluck('id', 'es_especial')->toArray();
        $profesionalId = DB::table('users')->where('role_id', 1)->value('id');
        
        if (empty($departamentos) || empty($tiposDocumento) || !$profesionalId) {
            $this->command->error('❌ Faltan datos base (departamentos, tipos de documento o usuario profesional)');
            return;
        }

        // ==========================================
        // CREAR 100 PACIENTES CON CONSULTAS
        // ==========================================
        $this->command->info('📝 Creando 100 pacientes con consultas variadas...');
        
        // Distribución de tipos de paciente
        $tiposPaciente = [
            1 => 30, // 30 Empleados
            2 => 40, // 40 Huéspedes
            3 => 20, // 20 Pasantes
            4 => 10, // 10 Externos
        ];

        $nombresM = [
            'Carlos', 'José', 'Luis', 'Miguel', 'Pedro', 'Diego', 'Fernando', 'Andrés', 'Roberto', 'Javier',
            'Alejandro', 'Sebastián', 'Mateo', 'Nicolás', 'Daniel', 'Gabriel', 'Ricardo', 'Alberto', 'Eduardo', 'Francisco',
            'Manuel', 'Antonio', 'Raúl', 'Sergio', 'Óscar', 'Iván', 'Jorge', 'Pablo', 'Héctor', 'Marcos',
            'Arturo', 'Emilio', 'Ernesto', 'Felipe', 'Guillermo', 'Ignacio', 'Jaime', 'Leonardo', 'Martín', 'Rafael'
        ];

        $nombresF = [
            'María', 'Ana', 'Carmen', 'Laura', 'Isabel', 'Sofía', 'Valentina', 'Gabriela', 'Camila', 'Daniela',
            'Natalia', 'Victoria', 'Andrea', 'Paula', 'Lucía', 'Elena', 'Patricia', 'Mónica', 'Sandra', 'Beatriz',
            'Rosa', 'Teresa', 'Silvia', 'Marta', 'Cristina', 'Pilar', 'Raquel', 'Julia', 'Alicia', 'Carolina',
            'Adriana', 'Cecilia', 'Fernanda', 'Graciela', 'Irene', 'Liliana', 'Marcela', 'Norma', 'Olga', 'Rocío'
        ];

        $apellidos = [
            'García', 'Rodríguez', 'Martínez', 'López', 'González', 'Hernández', 'Pérez', 'Sánchez',
            'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez', 'Díaz', 'Cruz', 'Morales', 'Reyes',
            'Gutiérrez', 'Ortiz', 'Mendoza', 'Silva', 'Castro', 'Vargas', 'Romero', 'Ruiz', 'Jiménez',
            'Medina', 'Aguilar', 'Navarro', 'Vega', 'Ramos', 'Gil', 'Serrano', 'Blanco', 'Molina',
            'Delgado', 'Moreno', 'Suárez', 'Álvarez', 'Muñoz', 'Cabrera', 'Campos', 'Cárdenas', 'Carrillo'
        ];

        // Diagnósticos para consultas generales
        $diagnosticosGenerales = [
            'Cefalea tensional leve',
            'Dolor abdominal agudo',
            'Gripe común',
            'Hipertensión arterial controlada',
            'Lumbalgia mecánica',
            'Gastritis aguda',
            'Faringitis viral',
            'Dermatitis de contacto',
            'Esguince de tobillo grado I',
            'Conjuntivitis alérgica',
            'Rinitis alérgica estacional',
            'Bronquitis aguda',
            'Contractura muscular cervical',
            'Ansiedad situacional',
            'Insomnio ocasional',
            'Migraña sin aura',
            'Dorsalgia postural',
            'Resfriado común',
            'Alergia alimentaria leve',
            'Fatiga laboral',
        ];

        // Tratamientos para consultas generales
        $tratamientosGenerales = [
            'Reposo relativo y analgésicos vía oral',
            'Hidratación abundante y antipiréticos según necesidad',
            'Antibióticos según indicación médica por 7 días',
            'Continuar con antihipertensivos habituales',
            'Antiinflamatorios no esteroideos y fisioterapia',
            'Protector gástrico en ayunas por 14 días',
            'Analgésicos y reposo vocal por 5 días',
            'Aplicación de crema tópica y evitar contacto con alérgeno',
            'Inmovilización parcial, aplicación de hielo y elevación',
            'Colirio antihistamínico y evitar exposición a alérgenos',
            'Antihistamínicos orales por 10 días',
            'Broncodilatadores y mucolíticos según necesidad',
            'Relajantes musculares y aplicación de calor local',
            'Técnicas de relajación y seguimiento psicológico',
            'Higiene del sueño y ansiolíticos según criterio médico',
        ];

        // Observaciones para exámenes ocupacionales
        $observacionesOcupacionales = [
            'Paciente en condiciones generales adecuadas',
            'Sin antecedentes patológicos relevantes',
            'Examen físico dentro de parámetros normales',
            'Signos vitales estables y normales',
            'Apto para desempeñar labores habituales',
            'Se recomienda control médico anual',
            'Buena capacidad funcional para el trabajo',
            'Sin limitaciones para actividad laboral',
        ];

        $contadorPacientes = 0;
        $contadorConsultas = 0;
        $contadorUsosInsumos = 0;
        $documentoBase = 25000000;

        foreach ($tiposPaciente as $tipoPacienteId => $cantidad) {
            for ($i = 0; $i < $cantidad; $i++) {
                $genero = rand(0, 1) ? 'M' : 'F';
                $nombres = $genero === 'M' ? $nombresM : $nombresF;
                $nombre = $nombres[array_rand($nombres)];
                $apellido = $apellidos[array_rand($apellidos)] . ' ' . $apellidos[array_rand($apellidos)];
                $documento = (string)($documentoBase + $contadorPacientes);

                // Crear persona
                $personaId = DB::table('personas')->insertGetId([
                    'tipo_documento_id' => $tiposDocumento[array_rand($tiposDocumento)],
                    'first_name' => $nombre,
                    'last_name' => $apellido,
                    'document' => $documento,
                    'gender' => $genero,
                    'birthdate' => Carbon::now()->subYears(rand(20, 65))->format('Y-m-d'),
                    'profesion' => ['Ingeniero/a', 'Técnico/a', 'Profesional', 'Administrativo/a', 'Operario/a'][rand(0, 4)],
                    'nivel_universitario' => ['Bachiller', 'Técnico Superior', 'Universitario', 'Postgrado'][rand(0, 3)],
                    'estado_civil' => ['Soltero/a', 'Casado/a', 'Divorciado/a', 'Viudo/a'][rand(0, 3)],
                    'direccion' => 'Urbanización ' . ['Los Robles', 'El Paraíso', 'Las Acacias', 'Bella Vista'][rand(0, 3)] . ', Calle ' . rand(1, 50),
                    'status' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Crear paciente
                $pacienteId = DB::table('pacientes')->insertGetId([
                    'persona_id' => $personaId,
                    'tipo_paciente_id' => $tipoPacienteId,
                    'departamento_id' => $departamentos[array_rand($departamentos)],
                    'status' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Crear entre 1 y 4 consultas por paciente
                $numConsultas = rand(1, 4);
                for ($j = 0; $j < $numConsultas; $j++) {
                    // Fecha aleatoria en los últimos 120 días
                    $diasAtras = rand(0, 119);
                    $fechaConsulta = Carbon::now()->subDays($diasAtras)->setTime(rand(8, 17), rand(0, 59));

                    // Alternar entre consulta general (70%) y examen ocupacional (30%)
                    $esEspecial = rand(1, 100) <= 30;
                    $tipoChequeoId = $esEspecial ? $tiposChequeo[1] : $tiposChequeo[0];

                    $chequeoId = DB::table('chequeos')->insertGetId([
                        'paciente_id' => $pacienteId,
                        'profesional_id' => $profesionalId,
                        'fecha_hora' => $fechaConsulta,
                        'tipo_chequeo_id' => $tipoChequeoId,
                        'status' => 'activo',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);

                    if ($esEspecial) {
                        // Examen ocupacional
                        $peso = rand(50, 100);
                        $talla = rand(150, 190) / 100;
                        $imc = round($peso / ($talla * $talla), 2);

                        DB::table('chequeos_especiales_detalles')->insert([
                            'chequeo_id' => $chequeoId,
                            'antiguedad' => rand(1, 15) . ' ' . ['mes', 'meses', 'año', 'años'][rand(0, 3)],
                            'peso' => $peso,
                            'talla' => $talla,
                            'imc' => $imc,
                            'pulso' => rand(60, 90),
                            't_arterial' => rand(100, 130) . '/' . rand(60, 90),
                            'fr' => rand(12, 20),
                            'spo2_prbpm' => rand(95, 99) . '%/' . rand(60, 90),
                            'observaciones' => $observacionesOcupacionales[array_rand($observacionesOcupacionales)],
                            'conclusion' => 'Apto para el trabajo',
                            'recomendaciones' => 'Control médico periódico anual',
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);
                    } else {
                        // Consulta general
                        DB::table('chequeos_comunes_detalles')->insert([
                            'chequeo_id' => $chequeoId,
                            'causa' => 'Consulta médica por molestia',
                            'descripcion' => $diagnosticosGenerales[array_rand($diagnosticosGenerales)],
                            'tratamiento' => $tratamientosGenerales[array_rand($tratamientosGenerales)],
                            'status' => 'activo',
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);
                    }

                    // ==========================================
                    // USAR INSUMOS CON CONTROL DE STOCK
                    // ==========================================
                    $numInsumos = rand(1, 5);
                    $insumosSeleccionados = (array) array_rand(array_flip($insumosIds), min($numInsumos, count($insumosIds)));

                    foreach ($insumosSeleccionados as $insumoId) {
                        // Verificar stock disponible
                        $stockActual = DB::table('insumos')->where('id', $insumoId)->value('cantidad_actual');
                        
                        if ($stockActual > 0) {
                            // Usar máximo el 10% del stock o 5 unidades (lo que sea menor)
                            $maxUso = min(5, max(1, intval($stockActual * 0.1)));
                            $cantidadUsada = rand(1, $maxUso);
                            
                            // Asegurarse de no usar más de lo disponible
                            $cantidadUsada = min($cantidadUsada, $stockActual);

                            // Registrar uso de insumo
                            DB::table('chequeo_insumos')->insert([
                                'chequeo_id' => $chequeoId,
                                'insumo_id' => $insumoId,
                                'cantidad_usada' => $cantidadUsada,
                                'status' => 1,
                                'created_at' => $fechaConsulta,
                                'updated_at' => $fechaConsulta,
                            ]);

                            // Actualizar stock (restar cantidad)
                            DB::table('insumos')
                                ->where('id', $insumoId)
                                ->decrement('cantidad_actual', $cantidadUsada);

                            $contadorUsosInsumos++;
                        }
                    }

                    $contadorConsultas++;
                }

                $contadorPacientes++;
            }
        }

        $this->command->info('');
        $this->command->info("✅ Se crearon $contadorPacientes pacientes:");
        $this->command->info("   - 30 Empleados");
        $this->command->info("   - 40 Huéspedes");
        $this->command->info("   - 20 Pasantes");
        $this->command->info("   - 10 Externos");
        $this->command->info("📊 Total de consultas: $contadorConsultas");
        $this->command->info("   - Consultas generales y exámenes ocupacionales");
        $this->command->info("💊 Total de usos de insumos: $contadorUsosInsumos");
        $this->command->info("✅ Stock controlado: sin valores negativos");
        $this->command->info("📅 Distribuidas en los últimos 120 días");
        $this->command->info("🏢 Pacientes distribuidos en todos los departamentos");
    }
}
