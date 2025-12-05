<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Chequeo;

class ReporteController extends Controller
{
    /**
     * GET /api/reportes/morbilidad?from=YYYY-MM-DD&to=YYYY-MM-DD
     * Cuenta personas distintas atendidas, por género y tipo de paciente.
     */
    public function morbilidad(Request $request)
    {
        $desde = $request->query('desde') ?? $request->query('from'); // desde o from
        $hasta = $request->query('hasta') ?? $request->query('to');   // hasta o to

        // Tomamos los chequeos y nos unimos con pacientes, personas y tipos_pacientes
        $query = Chequeo::query()
            ->join('pacientes', 'chequeos.paciente_id', '=', 'pacientes.id')
            ->join('personas', 'pacientes.persona_id', '=', 'personas.id')
            ->join('tipos_pacientes', 'pacientes.tipo_paciente_id', '=', 'tipos_pacientes.id')
            ->select([
                'pacientes.id as paciente_id',
                'personas.gender',
                'tipos_pacientes.tipo as tipo_paciente',
                'chequeos.fecha_hora',
            ]);

        // Filtrar por rango de fechas si vienen en el request
        if ($desde) {
            $query->whereDate('chequeos.fecha_hora', '>=', $desde);
        }

        if ($hasta) {
            $query->whereDate('chequeos.fecha_hora', '<=', $hasta);
        }

        $registros = $query->get();

        // 🔹 Queremos contar PERSONAS/PACIENTES DISTINTOS
        $pacientesUnicos = $registros->unique('paciente_id');

        $totalPacientes = $pacientesUnicos->count();
        $totalHombres   = $pacientesUnicos->where('gender', 'M')->count();
        $totalMujeres   = $pacientesUnicos->where('gender', 'F')->count();

        // Conteo por tipo de paciente (Empleado, Huesped, Pasante, Externo…)
        $porTipo = $pacientesUnicos
            ->groupBy('tipo_paciente')
            ->map(function ($items) {
                return $items->count();
            });

        return response()->json([
            'total_pacientes' => $totalPacientes,
            'total_hombres'   => $totalHombres,
            'total_mujeres'   => $totalMujeres,
            'por_tipo'        => $porTipo,
        ]);
    }

    /**
     * GET /api/reportes/estadisticas
     * Estadísticas generales para el dashboard
     */
    public function estadisticas(Request $request)
    {
        // Obtener parámetros opcionales
        $dias = $request->query('dias', 30); // Por defecto últimos 30 días
        
        $fechaDesde = now()->subDays($dias)->startOfDay();
        
        // Total de pacientes únicos
        $totalPacientes = \App\Models\Paciente::count();
        
        // Pacientes atendidos en el período
        $pacientesAtendidos = \App\Models\Chequeo::where('fecha_hora', '>=', $fechaDesde)
            ->distinct('paciente_id')
            ->count('paciente_id');
        
        // Distribución por género
        $porGenero = \App\Models\Paciente::join('personas', 'pacientes.persona_id', '=', 'personas.id')
            ->selectRaw('personas.gender, COUNT(*) as total')
            ->groupBy('personas.gender')
            ->get()
            ->mapWithKeys(function ($item) {
                return [$item->gender => $item->total];
            });
        
        // Distribución por tipo de paciente
        $porTipo = \App\Models\Paciente::join('tipos_pacientes', 'pacientes.tipo_paciente_id', '=', 'tipos_pacientes.id')
            ->selectRaw('tipos_pacientes.tipo, COUNT(*) as total')
            ->groupBy('tipos_pacientes.tipo')
            ->get()
            ->mapWithKeys(function ($item) {
                return [$item->tipo => $item->total];
            });
        
        // Consultas por departamento (últimos X días) - opcional si existe la tabla
        $porDepartamento = [];
        try {
            $porDepartamento = \App\Models\Chequeo::join('pacientes', 'chequeos.paciente_id', '=', 'pacientes.id')
                ->join('departamento', 'pacientes.departamento_id', '=', 'departamento.id')
                ->where('chequeos.fecha_hora', '>=', $fechaDesde)
                ->selectRaw('departamento.nombre_departamento as nombre, COUNT(*) as total')
                ->groupBy('departamento.nombre_departamento')
                ->get()
                ->mapWithKeys(function ($item) {
                    return [$item->nombre => $item->total];
                });
        } catch (\Exception $e) {
            // Si la tabla departamento no existe o hay error, continuamos sin ese dato
            $porDepartamento = [];
        }
        
        // Consultas por mes (últimos 6 meses)
        $consultasPorMes = \App\Models\Chequeo::where('fecha_hora', '>=', now()->subMonths(6))
            ->selectRaw('DATE_FORMAT(fecha_hora, "%Y-%m") as mes, COUNT(*) as total')
            ->groupBy('mes')
            ->orderBy('mes')
            ->get()
            ->mapWithKeys(function ($item) {
                return [$item->mes => $item->total];
            });
        
        // Top 5 diagnósticos más comunes
        $topDiagnosticos = \App\Models\ChequeoComunDetalle::selectRaw('descripcion, COUNT(*) as total')
            ->whereNotNull('descripcion')
            ->where('descripcion', '!=', '')
            ->groupBy('descripcion')
            ->orderByDesc('total')
            ->limit(5)
            ->get();
        
        // Estadísticas de insumos
        $totalInsumos = \App\Models\Insumo::count();
        $insumosConStock = \App\Models\Insumo::where('cantidad_actual', '>', 0)->count();
        $insumosSinStock = \App\Models\Insumo::where('cantidad_actual', '<=', 0)->count();
        
        // Top 5 insumos más usados
        $topInsumos = \App\Models\ChequeoInsumo::join('insumos', 'chequeo_insumos.insumo_id', '=', 'insumos.id')
            ->selectRaw('insumos.nombre, SUM(chequeo_insumos.cantidad_usada) as total_usado')
            ->groupBy('insumos.id', 'insumos.nombre')
            ->orderByDesc('total_usado')
            ->limit(5)
            ->get();
        
        return response()->json([
            'total_pacientes' => $totalPacientes,
            'pacientes_atendidos_periodo' => $pacientesAtendidos,
            'por_genero' => $porGenero,
            'por_tipo' => $porTipo,
            'por_departamento' => $porDepartamento,
            'consultas_por_mes' => $consultasPorMes,
            'top_diagnosticos' => $topDiagnosticos,
            'total_insumos' => $totalInsumos,
            'insumos_con_stock' => $insumosConStock,
            'insumos_sin_stock' => $insumosSinStock,
            'top_insumos' => $topInsumos,
            'periodo_dias' => $dias,
        ]);
    }
}
