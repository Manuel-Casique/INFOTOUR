<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Paciente;
use App\Http\Requests\StorePacienteRequest;
use App\Services\PacienteService;
use Illuminate\Http\Request;

class PacienteController extends Controller
{
    protected $pacienteService;

    public function __construct(PacienteService $pacienteService)
    {
        $this->pacienteService = $pacienteService;
    }

    /**
     * GET /api/pacientes
     * Lista pacientes con datos de persona y tipo (máx. 50).
     * Acepta filtros: q, tipo_paciente, tipo_documento, genero, edad_min, edad_max
     */
    public function index(Request $request)
    {
        $filters = $request->only(['q', 'tipo_paciente', 'tipo_documento', 'genero', 'edad_min', 'edad_max']);
        return $this->pacienteService->getPaginated(10, $filters);
    }

    /**
     * GET /api/pacientes/{id}
     * Retorna un shape unificado (cómodo para el front).
     */
    public function show($id)
    {
        $paciente = Paciente::with([
                'persona:id,first_name,last_name,document,gender,birthdate,nivel_universitario,estado_civil,profesion,direccion,status,tipo_documento_id',
                'tipoPaciente:id,tipo',
            ])
            ->findOrFail($id);

        return response()->json(
            $this->pacienteService->formatForResponse($paciente)
        );
    }

    /**
     * GET /api/pacientes/select
     * Lista compacta para combos/buscadores.
     */
    public function select()
    {
        return response()->json(
            $this->pacienteService->getForSelect(200)
        );
    }

    /**
     * POST /api/pacientes
     * Crea Persona + Paciente en una sola transacción.
     */
    public function store(StorePacienteRequest $request)
    {
        $paciente = $this->pacienteService->createWithPersona(
            $request->validated()
        );

        return response()->json(
            $this->pacienteService->formatForResponse($paciente),
            201
        );
    }

    /**
     * DELETE /api/pacientes/{id}
     * Elimina un paciente.
     */
    public function destroy($id)
    {
        $paciente = Paciente::find($id);
        if (!$paciente) {
            return response()->json(['message' => 'Paciente no encontrado'], 404);
        }
        $paciente->delete();
        return response()->json(['message' => 'Paciente eliminado'], 200);
    }

    /**
     * PUT /api/pacientes/{id}
     * Actualiza datos del paciente y su persona asociada.
     */
    public function update(Request $request, $id)
    {
        $paciente = Paciente::with('persona')->find($id);
        if (!$paciente) {
            return response()->json(['message' => 'Paciente no encontrado'], 404);
        }

        try {
            $data = $request->all();
            
            // Actualizamos campos de Persona si existen
            if (isset($data['persona']) && $paciente->persona) {
                $paciente->persona->update($data['persona']);
            }
            
            // Actualizamos campos directos del Paciente (ej. tipo_paciente_id)
            if (isset($data['tipo_paciente_id'])) {
                $paciente->update(['tipo_paciente_id' => $data['tipo_paciente_id']]);
            }
            
            return response()->json([
                'message' => 'Paciente actualizado correctamente'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al actualizar el paciente',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
