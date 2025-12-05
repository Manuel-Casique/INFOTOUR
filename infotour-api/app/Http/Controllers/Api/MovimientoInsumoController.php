<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ChequeoInsumo;
use Illuminate\Http\Request;

class MovimientoInsumoController extends Controller
{
    /**
     * GET /api/movimientos-insumos
     * Lista todos los movimientos de insumos con paginación
     */
    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 15);
        
        $movimientos = ChequeoInsumo::with([
            'insumo:id,nombre,descripcion',
            'chequeo.paciente.persona:id,first_name,last_name'
        ])
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);

        // Formatear la respuesta
        $movimientos->getCollection()->transform(function ($mov) {
            $pacienteNombre = 'N/A';
            if ($mov->chequeo && $mov->chequeo->paciente && $mov->chequeo->paciente->persona) {
                $persona = $mov->chequeo->paciente->persona;
                $pacienteNombre = "{$persona->first_name} {$persona->last_name}";
            }

            return [
                'id' => $mov->id,
                'fecha' => $mov->created_at ? $mov->created_at->format('Y-m-d H:i:s') : null,
                'insumo' => $mov->insumo ? $mov->insumo->nombre : 'N/A',
                'insumo_descripcion' => $mov->insumo ? $mov->insumo->descripcion : '',
                'cantidad_usada' => $mov->cantidad_usada,
                'paciente' => $pacienteNombre,
                'chequeo_id' => $mov->chequeo_id,
                'tipo_movimiento' => 'Salida', // Por ahora solo hay salidas (uso en consultas)
            ];
        });

        return response()->json($movimientos);
    }

    /**
     * GET /api/movimientos-insumos/{insumoId}
     * Lista movimientos de un insumo específico
     */
    public function porInsumo($insumoId, Request $request)
    {
        $perPage = $request->get('per_page', 15);
        
        $movimientos = ChequeoInsumo::with([
            'insumo:id,nombre,descripcion',
            'chequeo.paciente.persona:id,first_name,last_name'
        ])
            ->where('insumo_id', $insumoId)
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);

        $movimientos->getCollection()->transform(function ($mov) {
            $pacienteNombre = 'N/A';
            if ($mov->chequeo && $mov->chequeo->paciente && $mov->chequeo->paciente->persona) {
                $persona = $mov->chequeo->paciente->persona;
                $pacienteNombre = "{$persona->first_name} {$persona->last_name}";
            }

            return [
                'id' => $mov->id,
                'fecha' => $mov->created_at ? $mov->created_at->format('Y-m-d H:i:s') : null,
                'cantidad_usada' => $mov->cantidad_usada,
                'paciente' => $pacienteNombre,
                'chequeo_id' => $mov->chequeo_id,
            ];
        });

        return response()->json($movimientos);
    }
}
