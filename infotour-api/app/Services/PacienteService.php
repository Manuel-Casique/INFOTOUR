<?php

namespace App\Services;

use App\Models\Paciente;
use App\Models\Persona;
use Illuminate\Support\Facades\DB;

class PacienteService
{
    /**
     * Crear paciente con persona en una transacción
     */
    public function createWithPersona(array $data): Paciente
    {
        return DB::transaction(function () use ($data) {
            // 1) Crear Persona
            $persona = Persona::create([
                'first_name'          => $data['first_name'],
                'last_name'           => $data['last_name'],
                'document'            => $data['document'],
                'tipo_documento_id'   => $data['tipo_documento_id'],
                'gender'              => $data['gender'] ?? null,
                'birthdate'           => $data['birthdate'] ?? null,
                'nivel_universitario' => $data['nivel_universitario'] ?? null,
                'estado_civil'        => $data['estado_civil'] ?? null,
                'profesion'           => $data['profesion'] ?? null,
                'direccion'           => $data['direccion'] ?? null,
                'status'              => $data['status'] ?? 1,
            ]);

            // 2) Crear Paciente
            $paciente = Paciente::create([
                'persona_id'       => $persona->id,
                'tipo_paciente_id' => $data['tipo_paciente_id'],
                'status'           => $data['status'] ?? 1,
            ]);

            // 3) Cargar relaciones
            $paciente->load([
                'persona:id,first_name,last_name,document,gender,birthdate,nivel_universitario,estado_civil,profesion,direccion,tipo_documento_id',
                'tipoPaciente:id,tipo',
            ]);

            return $paciente;
        });
    }

    /**
     * Formatear paciente para respuesta unificada
     */
    public function formatForResponse(Paciente $paciente): array
    {
        return [
            'id'            => $paciente->id,
            'tipo_paciente' => optional($paciente->tipoPaciente)->tipo ?? '—',
            'persona'       => [
                'first_name'          => $paciente->persona->first_name ?? null,
                'last_name'           => $paciente->persona->last_name ?? null,
                'document'            => $paciente->persona->document ?? null,
                'gender'              => $paciente->persona->gender ?? null,
                'birthdate'           => $paciente->persona->birthdate ? $paciente->persona->birthdate->toDateString() : null,
                'nivel_universitario' => $paciente->persona->nivel_universitario ?? null,
                'estado_civil'        => $paciente->persona->estado_civil ?? null,
                'profesion'           => $paciente->persona->profesion ?? null,
                'direccion'           => $paciente->persona->direccion ?? null,
                'status'              => (bool)($paciente->persona->status ?? true),
                'tipo_documento_id'   => $paciente->persona->tipo_documento_id ?? null,
            ],
        ];
    }

    /**
     * Obtener pacientes con paginación
     */
    public function getPaginated(int $perPage = 10)
    {
        return Paciente::with([
                'persona:id,first_name,last_name,document,gender,birthdate,nivel_universitario,estado_civil,profesion,direccion,status,tipo_documento_id',
                'persona.tipoDocumento',
                'tipoPaciente:id,tipo'
            ])
            ->orderBy('id', 'desc')
            ->paginate($perPage);
    }

    /**
     * Obtener lista para select/combos
     */
    public function getForSelect(int $limit = 200): array
    {
        return Paciente::query()
            ->with(['persona:id,first_name,last_name,document', 'tipoPaciente:id,tipo'])
            ->orderByDesc('id')
            ->take($limit)
            ->get()
            ->map(function ($p) {
                return [
                    'id'     => $p->id,
                    'nombre' => trim(($p->persona->first_name ?? '') . ' ' . ($p->persona->last_name ?? '')) ?: '—',
                    'cedula' => $p->persona->document ?? '—',
                    'tipo'   => optional($p->tipoPaciente)->tipo ?? '—',
                ];
            })
            ->toArray();
    }
}
