<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Insumo;
use App\Http\Requests\StoreInsumoRequest;
use App\Http\Requests\UpdateInsumoRequest;

class InsumoController extends Controller
{
    /**
     * GET /api/insumos?q=&page=
     * Listado paginado con búsqueda simple.
     */
    public function index(Request $request)
    {
        $q = $request->query('q');

        $query = Insumo::query();

        if ($q) {
            $query->where(function ($sub) use ($q) {
                $sub->where('nombre', 'like', '%' . $q . '%')
                    ->orWhere('descripcion', 'like', '%' . $q . '%');
            });
        }

        $insumos = $query
            ->orderBy('nombre')
            ->paginate(10);

        return response()->json($insumos);
    }

    /**
     * GET /api/insumos/{id}
     * Devuelve un insumo por id.
     */
    public function show($id)
    {
        $insumo = Insumo::findOrFail($id);

        return response()->json($insumo);
    }

    /**
     * POST /api/insumos
     * Crea un insumo.
     */
    public function store(StoreInsumoRequest $request)
    {
        $data = $request->validated();

        if (!isset($data['status'])) {
            $data['status'] = 1;
        }

        $insumo = Insumo::create($data);

        return response()->json($insumo, 201);
    }

    /**
     * PUT /api/insumos/{id}
     * Actualiza un insumo.
     */
    public function update(UpdateInsumoRequest $request, $id)
    {
        $insumo = Insumo::findOrFail($id);

        $data = $request->validated();

        $insumo->update($data);

        return response()->json($insumo);
    }

    /**
     * DELETE /api/insumos/{id}
     */
    public function destroy($id)
    {
        $insumo = Insumo::findOrFail($id);
        $insumo->delete();

        return response()->json(['message' => 'Insumo eliminado']);
    }

        public function all()
            {
                $rows = Insumo::query()
                    ->where('status', 1)
                    ->orderBy('nombre')
                    ->get(['id', 'nombre', 'cantidad_actual']);

                return response()->json($rows);
            }

}
