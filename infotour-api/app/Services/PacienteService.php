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
     * Obtener pacientes con paginación y filtros
     * 
     * @param int $perPage Registros por página
     * @param array $filters Filtros: q, tipo_paciente, tipo_documento, genero, edad_min, edad_max
     */
    public function getPaginated(int $perPage = 10, array $filters = [])
    {
        $query = Paciente::with([
                'persona:id,first_name,last_name,document,gender,birthdate,nivel_universitario,estado_civil,profesion,direccion,status,tipo_documento_id',
                'persona.tipoDocumento',
                'tipoPaciente:id,tipo',
                'departamento:id,nombre_departamento'
            ]);

        // Filtro de búsqueda general (q)
        if (!empty($filters['q'])) {
            $q = $filters['q'];
            $query->whereHas('persona', function($subQuery) use ($q) {
                $subQuery->where(function($q2) use ($q) {
                    $q2->where('first_name', 'LIKE', "%{$q}%")
                       ->orWhere('last_name', 'LIKE', "%{$q}%")
                       ->orWhere('document', 'LIKE', "%{$q}%");
                });
            });
        }

        // Filtro por tipo de paciente
        if (!empty($filters['tipo_paciente'])) {
            $query->whereHas('tipoPaciente', function($subQuery) use ($filters) {
                $subQuery->where('tipo', $filters['tipo_paciente']);
            });
        }

        // Filtro por tipo de documento (Venezolano/Extranjero)
        if (!empty($filters['tipo_documento'])) {
            $tipoDoc = strtolower($filters['tipo_documento']);
            $query->whereHas('persona.tipoDocumento', function($subQuery) use ($tipoDoc) {
                if ($tipoDoc === 'v' || $tipoDoc === 'venezolano') {
                    $subQuery->where('tipo', 'LIKE', 'Venezolano%');
                } elseif ($tipoDoc === 'e' || $tipoDoc === 'extranjero') {
                    $subQuery->where('tipo', 'LIKE', 'Extranjero%');
                }
            });
        }

        // Filtro por género
        if (!empty($filters['genero'])) {
            $query->whereHas('persona', function($subQuery) use ($filters) {
                $subQuery->where('gender', $filters['genero']);
            });
        }

        // Filtro por edad (calculada)
        if (isset($filters['edad_min']) || isset($filters['edad_max'])) {
            $query->whereHas('persona', function($subQuery) use ($filters) {
                if (isset($filters['edad_min'])) {
                    $edadMin = (int)$filters['edad_min'];
                    $fechaMax = now()->subYears($edadMin)->endOfYear()->format('Y-m-d');
                    $subQuery->where('birthdate', '<=', $fechaMax);
                }
                if (isset($filters['edad_max'])) {
                    $edadMax = (int)$filters['edad_max'];
                    $fechaMin = now()->subYears($edadMax + 1)->startOfYear()->format('Y-m-d');
                    $subQuery->where('birthdate', '>=', $fechaMin);
                }
            });
        }

        return $query->orderBy('id', 'desc')->paginate($perPage);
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
