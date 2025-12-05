<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;

class SoporteController extends Controller
{
    /**
     * Crear respaldo de la base de datos
     */
    public function crearRespaldo()
    {
        try {
            $database = env('DB_DATABASE');
            $filename = 'backup_' . Carbon::now()->format('Y-m-d_His') . '.sql';
            $path = storage_path('app/backups/' . $filename);
            
            // Crear directorio si no existe
            if (!file_exists(storage_path('app/backups'))) {
                mkdir(storage_path('app/backups'), 0755, true);
            }
            
            // Obtener todas las tablas
            $tables = DB::select('SHOW TABLES');
            $tableKey = 'Tables_in_' . $database;
            
            $sql = "-- Respaldo de Base de Datos: $database\n";
            $sql .= "-- Fecha: " . Carbon::now()->format('Y-m-d H:i:s') . "\n\n";
            $sql .= "SET FOREIGN_KEY_CHECKS=0;\n\n";
            
            foreach ($tables as $table) {
                $tableName = $table->$tableKey;
                
                // Estructura de la tabla
                $createTable = DB::select("SHOW CREATE TABLE `$tableName`");
                $sql .= "-- Estructura de tabla para `$tableName`\n";
                $sql .= "DROP TABLE IF EXISTS `$tableName`;\n";
                $sql .= $createTable[0]->{'Create Table'} . ";\n\n";
                
                // Datos de la tabla
                $rows = DB::table($tableName)->get();
                if ($rows->count() > 0) {
                    $sql .= "-- Datos para la tabla `$tableName`\n";
                    
                    foreach ($rows as $row) {
                        $values = [];
                        foreach ($row as $value) {
                            if (is_null($value)) {
                                $values[] = 'NULL';
                            } else {
                                $values[] = "'" . addslashes($value) . "'";
                            }
                        }
                        $sql .= "INSERT INTO `$tableName` VALUES (" . implode(', ', $values) . ");\n";
                    }
                    $sql .= "\n";
                }
            }
            
            $sql .= "SET FOREIGN_KEY_CHECKS=1;\n";
            
            // Guardar archivo
            file_put_contents($path, $sql);
            
            if (file_exists($path)) {
                return response()->json([
                    'success' => true,
                    'message' => 'Respaldo creado exitosamente',
                    'filename' => $filename,
                    'size' => filesize($path),
                    'date' => Carbon::now()->format('Y-m-d H:i:s'),
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => 'Error al crear el respaldo',
                ], 500);
            }
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error: ' . $e->getMessage(),
            ], 500);
        }
    }
    
    /**
     * Listar respaldos disponibles
     */
    public function listarRespaldos()
    {
        try {
            $backupPath = storage_path('app/backups');
            
            if (!file_exists($backupPath)) {
                return response()->json([]);
            }
            
            $files = glob($backupPath . '/*.sql');
            $backups = [];
            
            foreach ($files as $file) {
                $backups[] = [
                    'filename' => basename($file),
                    'size' => filesize($file),
                    'date' => date('Y-m-d H:i:s', filemtime($file)),
                ];
            }
            
            // Ordenar por fecha descendente
            usort($backups, function($a, $b) {
                return strcmp($b['date'], $a['date']);
            });
            
            return response()->json($backups);
            
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
            ], 500);
        }
    }
    
    /**
     * Descargar respaldo
     */
    public function descargarRespaldo($filename)
    {
        try {
            $path = storage_path('app/backups/' . $filename);
            
            if (!file_exists($path)) {
                return response()->json([
                    'error' => 'Archivo no encontrado',
                ], 404);
            }
            
            return response()->download($path);
            
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}
