<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Chequeo;
use App\Models\ChequeoComunDetalle;
use App\Models\ChequeoEspecialDetalle;
use App\Models\TipoChequeo;
use App\Models\Insumo;
use App\Http\Requests\StoreChequeoRequest;
use App\Http\Requests\UpdateChequeoRequest;
use Illuminate\Support\Facades\DB;

class ChequeoController extends Controller
{
    /**
     * GET /api/chequeos
     * Lista chequeos con datos del paciente.
     * Acepta filtros: q, tipo_paciente, tipo_documento, tipo_chequeo, fecha_desde, fecha_hasta
     */
    public function index(Request $request)
    {
        $query = Chequeo::with([
            'paciente.persona.tipoDocumento',
            'paciente.tipoPaciente',
            'tipoChequeo',
        ]);

        // Filtro por paciente_id (para historial de un paciente específico)
        if ($request->filled('paciente_id')) {
            $query->where('paciente_id', $request->paciente_id);
        }

        // Filtro de búsqueda general (q) - busca en nombre, apellido y documento
        if ($request->filled('q')) {
            $q = $request->q;
            $query->whereHas('paciente.persona', function($subQuery) use ($q) {
                $subQuery->where(function($q2) use ($q) {
                    $q2->where('first_name', 'LIKE', "%{$q}%")
                       ->orWhere('last_name', 'LIKE', "%{$q}%")
                       ->orWhere('document', 'LIKE', "%{$q}%");
                });
            });
        }

        // Filtro por tipo de paciente
        if ($request->filled('tipo_paciente')) {
            $query->whereHas('paciente.tipoPaciente', function($subQuery) use ($request) {
                $subQuery->where('tipo', $request->tipo_paciente);
            });
        }

        // Filtro por tipo de documento (V/E)
        if ($request->filled('tipo_documento')) {
            $tipoDoc = strtolower($request->tipo_documento);
            $query->whereHas('paciente.persona.tipoDocumento', function($subQuery) use ($tipoDoc) {
                if ($tipoDoc === 'v' || $tipoDoc === 'venezolano') {
                    $subQuery->where('tipo', 'LIKE', 'Venezolano%');
                } elseif ($tipoDoc === 'e' || $tipoDoc === 'extranjero') {
                    $subQuery->where('tipo', 'LIKE', 'Extranjero%');
                }
            });
        }

        // Filtro por tipo de chequeo (Consulta normal / Examen ocupacional)
        if ($request->filled('tipo_chequeo')) {
            $tipoChequeo = $request->tipo_chequeo;
            if (str_contains(strtolower($tipoChequeo), 'ocupacional') || str_contains(strtolower($tipoChequeo), 'especial')) {
                // Buscar tipo_chequeo con es_especial = 1
                $query->whereHas('tipoChequeo', function($subQuery) {
                    $subQuery->where('es_especial', 1);
                });
            } else {
                // Buscar tipo_chequeo con es_especial = 0
                $query->whereHas('tipoChequeo', function($subQuery) {
                    $subQuery->where('es_especial', 0);
                });
            }
        }

        // Filtro por rango de fechas
        if ($request->filled('fecha_desde')) {
            $query->whereDate('fecha_hora', '>=', $request->fecha_desde);
        }

        if ($request->filled('fecha_hasta')) {
            $query->whereDate('fecha_hora', '<=', $request->fecha_hasta);
        }

        $rows = $query
            ->orderByDesc('fecha_hora')
            ->paginate(10);

        $rows->getCollection()->transform(function (\App\Models\Chequeo $c) {
            $persona      = $c->paciente?->persona;
            $tipoPaciente = $c->paciente?->tipoPaciente;

            return [
                'id'            => $c->id,
                'fecha_hora'    => optional($c->fecha_hora)->format('Y-m-d H:i:s'),
                'paciente'      => $persona
                    ? trim(($persona->first_name ?? '') . ' ' . ($persona->last_name ?? ''))
                    : '—',
                'documento'     => $persona->document ?? '—',
                'tipo_documento'=> match(strtolower($persona->tipoDocumento->tipo ?? '')) {
                    'venezolano' => 'V',
                    'extranjero' => 'E',
                    'pasaporte'  => 'P',
                    default      => $persona->tipoDocumento->tipo ? substr($persona->tipoDocumento->tipo, 0, 1) : '—',
                },
                'tipo_paciente' => $tipoPaciente->tipo ?? null,
                'tipo_chequeo'  => $c->tipo_atencion === 'ocupacional'
                    ? 'Examen ocupacional'
                    : 'Consulta normal',
                'paciente_id'   => $c->paciente_id,
            ];
        });

        return response()->json($rows);
    }

    public function show($id)
    {
        $c = Chequeo::with([
            'paciente.persona',
            'paciente.tipoPaciente',
            'tipoChequeo',
        ])->findOrFail($id);

        $persona      = $c->paciente?->persona;
        $tipoPaciente = $c->paciente?->tipoPaciente;

        $esEspecial   = $c->tipoChequeo && (int) $c->tipoChequeo->es_especial === 1;
        $tipoAtencion = $esEspecial ? 'ocupacional' : 'normal';

        $base = [
            'id'            => $c->id,
            'paciente_id'   => $c->paciente_id,
            'fecha'         => $c->fecha_hora ? $c->fecha_hora->format('Y-m-d') : null,
            'fecha_hora'    => $c->fecha_hora ? $c->fecha_hora->format('Y-m-d') : null,
            'tipo_atencion' => $tipoAtencion,
            'tipo_chequeo_id' => $c->tipo_chequeo_id,

            'paciente' => [
                'id' => $c->paciente?->id,
                'persona' => $persona ? [
                    'first_name' => $persona->first_name,
                    'last_name' => $persona->last_name,
                    'document' => $persona->document,
                    'profesion' => $persona->profesion,
                ] : null,
                'tipo_paciente' => $tipoPaciente?->tipo,
            ],

            'paciente_nombre' => $persona
                ? trim(($persona->first_name ?? '') . ' ' . ($persona->last_name ?? ''))
                : '—',
            'paciente_documento' => $persona->document ?? '—',
            'tipo_paciente'      => $tipoPaciente->tipo ?? null,
        ];

        if (!$esEspecial) {
            $det = ChequeoComunDetalle::where('chequeo_id', $c->id)->first();
            $base['motivo']       = $det->causa ?? null;
            $base['diagnostico']  = $det->descripcion ?? null;
            $base['tratamiento']  = $det->tratamiento ?? null;
        } else {
            $det = ChequeoEspecialDetalle::where('chequeo_id', $c->id)->first();
            if ($det) {
                // Devolver datos ocupacionales en objeto anidado
                $base['ocupacional'] = [
                    'antiguedad'        => $det->antiguedad,
                    'peso'              => $det->peso,
                    'talla'             => $det->talla,
                    'imc'               => $det->imc,
                    'pulso'             => $det->pulso,
                    't_arterial'        => $det->t_arterial,
                    'fr'                => $det->fr,
                    'spo2_prbpm'        => $det->spo2_prbpm,
                    'observaciones'     => $det->observaciones,
                    'otras_observacion' => $det->otras_observacion,
                    'conclusion'        => $det->conclusion,
                    'recomendaciones'   => $det->recomendaciones,
                ];
            }
        }

        $insumos = DB::table('chequeo_insumos')
            ->where('chequeo_id', $c->id)
            ->get(['insumo_id', 'cantidad_usada'])
            ->toArray();

        $base['insumos'] = $insumos;

        return response()->json($base);
    }

    public function store(StoreChequeoRequest $request)
    {
        $data = $request->validated();

        $tipoChequeoId = $data['tipo_chequeo_id'] ?? null;

        if (!$tipoChequeoId) {
            $tipoAtencion = strtolower($data['tipo_atencion'] ?? '');

            switch ($tipoAtencion) {
                case 'ocupacional':
                case 'examen ocupacional':
                case 'especial':
                    $tipoChequeoId = 2;
                    break;

                case 'normal':
                case 'consulta':
                default:
                    $tipoChequeoId = 1;
                    break;
            }
        }

        $tipoChequeo = TipoChequeo::findOrFail($tipoChequeoId);

        $chequeo = DB::transaction(function () use ($data, $tipoChequeo, $request) {

            $user = $request->user();

            $chequeo = Chequeo::create([
                'paciente_id'      => $data['paciente_id'],
                'profesional_id'   => $user ? $user->id : 1,
                'tipo_chequeo_id'  => $tipoChequeo->id,
                'fecha_hora'       => isset($data['fecha'])
                    ? ($data['fecha'] . ' 00:00:00')
                    : now(),
                'status'           => 1,
            ]);

            if ((int) $tipoChequeo->es_especial === 1) {
                $peso  = isset($data['peso'])  ? (float) $data['peso']  : null;
                $talla = isset($data['talla']) ? (float) $data['talla'] : null;
                $imc   = isset($data['imc'])   ? (float) $data['imc']   : null;

                if ((!$imc || $imc <= 0) && $peso && $talla && $talla > 0) {
                    $imc = round($peso / ($talla * $talla), 2);
                }

                ChequeoEspecialDetalle::create([
                    'chequeo_id'        => $chequeo->id,
                    'antiguedad'        => $data['antiguedad'] ?? null,
                    'peso'              => $peso ?: null,
                    'talla'             => $talla ?: null,
                    'imc'               => $imc ?: null,
                    'pulso'             => $data['pulso'] ?? null,
                    't_arterial'        => $data['t_arterial'] ?? null,
                    'fr'                => $data['fr'] ?? null,
                    'spo2_prbpm'        => $data['spo2_prbpm'] ?? null,
                    'observaciones'     => $data['observaciones'] ?? $data['diagnostico'] ?? null,
                    'otras_observacion' => $data['otras_observacion'] ?? null,
                    'conclusion'        => $data['conclusion'] ?? null,
                    'recomendaciones'   => $data['recomendaciones'] ?? null,
                ]);
            } else {
                ChequeoComunDetalle::create([
                    'chequeo_id'   => $chequeo->id,
                    'causa'        => $data['motivo'] ?? null,
                    'descripcion'  => $data['diagnostico'] ?? null,
                    'tratamiento'  => $data['tratamiento'] ?? null,
                ]);
            }

            // Registrar insumos usados y actualizar stock
            if (!empty($data['insumos']) && is_array($data['insumos'])) {
                foreach ($data['insumos'] as $ins) {
                    if (isset($ins['insumo_id'], $ins['cantidad_usada'])) {
                        // Buscar el insumo
                        $insumo = Insumo::find($ins['insumo_id']);
                        if ($insumo) {
                            // Verificar que hay stock suficiente
                            if ($insumo->cantidad_actual >= $ins['cantidad_usada']) {
                                // Registrar el uso
                                DB::table('chequeo_insumos')->insert([
                                    'chequeo_id' => $chequeo->id,
                                    'insumo_id'  => $ins['insumo_id'],
                                    'cantidad_usada' => $ins['cantidad_usada'],
                                    'created_at' => now(),
                                    'updated_at' => now(),
                                ]);
                                
                                // Actualizar el stock
                                $insumo->decrement('cantidad_actual', $ins['cantidad_usada']);
                            } else {
                                throw new \Exception("Stock insuficiente para el insumo: {$insumo->nombre}. Disponible: {$insumo->cantidad_actual}, Requerido: {$ins['cantidad_usada']}");
                            }
                        }
                    }
                }
            }

            return $chequeo;
        });

        return response()->json([
            'id'      => $chequeo->id,
            'message' => 'Chequeo creado exitosamente',
        ], 201);
    }

    public function update(UpdateChequeoRequest $request, $id)
    {
        $chequeo = Chequeo::findOrFail($id);
        $data = $request->validated();

        DB::transaction(function () use ($chequeo, $data) {
            if (isset($data['fecha'])) {
                $chequeo->fecha_hora = $data['fecha'] . ' 00:00:00';
                $chequeo->save();
            }

            $esEspecial = $chequeo->tipoChequeo && (int) $chequeo->tipoChequeo->es_especial === 1;

            if (!$esEspecial) {
                $det = ChequeoComunDetalle::firstOrNew(['chequeo_id' => $chequeo->id]);
                $det->causa        = $data['motivo'] ?? $det->causa;
                $det->descripcion  = $data['diagnostico'] ?? $det->descripcion;
                $det->tratamiento  = $data['tratamiento'] ?? $det->tratamiento;
                $det->save();
            } else {
                $det = ChequeoEspecialDetalle::firstOrNew(['chequeo_id' => $chequeo->id]);

                if (isset($data['antiguedad']))        $det->antiguedad        = $data['antiguedad'];
                if (isset($data['peso']))              $det->peso              = $data['peso'];
                if (isset($data['talla']))             $det->talla             = $data['talla'];
                if (isset($data['imc']))               $det->imc               = $data['imc'];
                if (isset($data['pulso']))             $det->pulso             = $data['pulso'];
                if (isset($data['t_arterial']))        $det->t_arterial        = $data['t_arterial'];
                if (isset($data['fr']))                $det->fr                = $data['fr'];
                if (isset($data['spo2_prbpm']))        $det->spo2_prbpm        = $data['spo2_prbpm'];
                if (isset($data['observaciones']))     $det->observaciones     = $data['observaciones'];
                if (isset($data['otras_observacion'])) $det->otras_observacion = $data['otras_observacion'];
                if (isset($data['conclusion']))        $det->conclusion        = $data['conclusion'];
                if (isset($data['recomendaciones']))   $det->recomendaciones   = $data['recomendaciones'];

                $peso  = $det->peso;
                $talla = $det->talla;
                $imc   = $det->imc;

                if ((!$imc || $imc <= 0) && $peso && $talla && $talla > 0) {
                    $det->imc = round($peso / ($talla * $talla), 2);
                }

                $det->save();
            }

            if (isset($data['insumos']) && is_array($data['insumos'])) {
                DB::table('chequeo_insumos')->where('chequeo_id', $chequeo->id)->delete();

                foreach ($data['insumos'] as $ins) {
                    if (isset($ins['insumo_id'], $ins['cantidad_usada'])) {
                        DB::table('chequeo_insumos')->insert([
                            'chequeo_id' => $chequeo->id,
                            'insumo_id'  => $ins['insumo_id'],
                            'cantidad_usada'   => $ins['cantidad_usada'],
                        ]);
                    }
                }
            }
        });

        return response()->json([
            'id'      => $chequeo->id,
            'message' => 'Chequeo actualizado exitosamente',
        ]);
    }

    public function historial($pacienteId)
    {
        $chequeos = Chequeo::with([
            'tipoChequeo',
            'profesional:id,name',
        ])
            ->where('paciente_id', $pacienteId)
            ->orderByDesc('fecha_hora')
            ->get();

        $result = $chequeos->map(function ($c) {
            $esEspecial = $c->tipoChequeo && (int) $c->tipoChequeo->es_especial === 1;

            $base = [
                'id'              => $c->id,
                'fecha'           => $c->fecha_hora ? $c->fecha_hora->format('Y-m-d') : null,
                'tipo_atencion'   => $esEspecial ? 'ocupacional' : 'normal',
                'profesional'     => $c->profesional->name ?? '—',
            ];

            if (!$esEspecial) {
                $det = ChequeoComunDetalle::where('chequeo_id', $c->id)->first();
                $base['motivo']       = $det->causa ?? null;
                $base['diagnostico']  = $det->descripcion ?? null;
                $base['tratamiento']  = $det->tratamiento ?? null;
            } else {
                $det = ChequeoEspecialDetalle::where('chequeo_id', $c->id)->first();
                if ($det) {
                    $base['antiguedad']        = $det->antiguedad;
                    $base['peso']              = $det->peso;
                    $base['talla']             = $det->talla;
                    $base['imc']               = $det->imc;
                    $base['pulso']             = $det->pulso;
                    $base['t_arterial']        = $det->t_arterial;
                    $base['fr']                = $det->fr;
                    $base['spo2_prbpm']        = $det->spo2_prbpm;
                    $base['observaciones']     = $det->observaciones;
                    $base['otras_observacion'] = $det->otras_observacion;
                    $base['conclusion']        = $det->conclusion;
                    $base['recomendaciones']   = $det->recomendaciones;
                }
            }

            return $base;
        });

        return response()->json($result);
    }

    /**
     * DELETE /api/chequeos/{id}
     * Elimina un chequeo y sus detalles asociados.
     */
    public function destroy($id)
    {
        try {
            $chequeo = Chequeo::find($id);
            if (!$chequeo) {
                return response()->json(['message' => 'Chequeo no encontrado'], 404);
            }

            // Eliminar detalles asociados
            ChequeoComunDetalle::where('chequeo_id', $id)->delete();
            ChequeoEspecialDetalle::where('chequeo_id', $id)->delete();
            
            // Eliminar el chequeo
            $chequeo->delete();

            return response()->json(['message' => 'Chequeo eliminado correctamente'], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al eliminar el chequeo',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}

