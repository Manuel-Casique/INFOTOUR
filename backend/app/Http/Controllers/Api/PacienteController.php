<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Paciente;
use App\Models\Persona;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class PacienteController extends Controller
{
    // GET /api/pacientes?q=texto&page=1
    public function index(Request $req)
    {
        $q = trim((string) $req->query('q', ''));

        $query = Paciente::query()
            ->with(['persona'])
            ->where('status', 1);

        if ($q !== '') {
            $query->whereHas('persona', function ($qq) use ($q) {
                $qq->where('first_name', 'like', "%$q%")
                   ->orWhere('last_name', 'like', "%$q%")
                   ->orWhere('document', 'like', "%$q%");
            });
        }

        $items = $query->orderBy('id', 'desc')->paginate(10);
        return response()->json($items);
    }

    // GET /api/pacientes/{id}
    public function show($id)
    {
        $pac = Paciente::with(['persona'])->find($id);
        if (!$pac) return response()->json(['message' => 'No encontrado'], 404);
        return response()->json($pac);
    }

    // POST /api/pacientes  (crea persona + paciente)
    public function store(Request $req)
    {
        $data = $req->validate([
            // persona
            'tipo_documento_id'   => ['required', 'integer'],
            'first_name'          => ['required', 'string', 'max:100'],
            'last_name'           => ['required', 'string', 'max:100'],
            'document'            => ['required', 'string', 'max:20', 'unique:personas,document'],
            'gender'              => ['nullable', 'string', 'max:1'],
            'birthdate'           => ['nullable', 'date'],
            'nivel_universitario' => ['nullable', 'string', 'max:100'],
            'estado_civil'        => ['nullable', 'string', 'max:50'],
            'profesion'           => ['nullable', 'string', 'max:100'],
            'direccion'           => ['nullable', 'string'],

            // paciente
            'tipo_paciente_id'    => ['required', 'integer'],
            'departamento_id'     => ['nullable', 'integer'],
        ]);

        return DB::transaction(function () use ($data) {
            $persona = Persona::create([
                'tipo_documento_id'   => $data['tipo_documento_id'],
                'first_name'          => $data['first_name'],
                'last_name'           => $data['last_name'],
                'document'            => $data['document'],
                'gender'              => $data['gender'] ?? null,
                'birthdate'           => $data['birthdate'] ?? null,
                'nivel_universitario' => $data['nivel_universitario'] ?? null,
                'estado_civil'        => $data['estado_civil'] ?? null,
                'profesion'           => $data['profesion'] ?? null,
                'direccion'           => $data['direccion'] ?? null,
                'status'              => 1,
            ]);

            $paciente = Paciente::create([
                'persona_id'       => $persona->id,
                'tipo_paciente_id' => $data['tipo_paciente_id'],
                'departamento_id'  => $data['departamento_id'] ?? null,
                'status'           => 1,
            ]);

            return response()->json(
                $paciente->load(['persona']),
                201
            );
        });
    }

    // PUT /api/pacientes/{id}  (edita persona + paciente)
    public function update(Request $req, $id)
    {
        $pac = Paciente::with('persona')->find($id);
        if (!$pac) return response()->json(['message' => 'No encontrado'], 404);

        $data = $req->validate([
            'tipo_documento_id'   => ['nullable', 'integer'],
            'first_name'          => ['nullable', 'string', 'max:100'],
            'last_name'           => ['nullable', 'string', 'max:100'],
            'document'            => [
                'nullable', 'string', 'max:20',
                Rule::unique('personas', 'document')->ignore($pac->persona_id)
            ],
            'gender'              => ['nullable', 'string', 'max:1'],
            'birthdate'           => ['nullable', 'date'],
            'nivel_universitario' => ['nullable', 'string', 'max:100'],
            'estado_civil'        => ['nullable', 'string', 'max:50'],
            'profesion'           => ['nullable', 'string', 'max:100'],
            'direccion'           => ['nullable', 'string'],

            'tipo_paciente_id'    => ['nullable', 'integer'],
            'departamento_id'     => ['nullable', 'integer'],
            'status'              => ['nullable', 'integer'],
        ]);

        return DB::transaction(function () use ($pac, $data) {
            // persona
            $pac->persona->fill(array_intersect_key($data, array_flip([
                'tipo_documento_id','first_name','last_name','document','gender',
                'birthdate','nivel_universitario','estado_civil','profesion','direccion'
            ])));
            $pac->persona->save();

            // paciente
            $pac->fill(array_intersect_key($data, array_flip([
                'tipo_paciente_id','departamento_id','status'
            ])));
            $pac->save();

            return response()->json($pac->load(['persona']));
        });
    }

    // DELETE /api/pacientes/{id}  (baja lógica)
    public function destroy($id)
    {
        $pac = Paciente::find($id);
        if (!$pac) return response()->json(['message' => 'No encontrado'], 404);
        $pac->status = 0;
        $pac->save();
        return response()->json(['ok' => true]);
    }
}
