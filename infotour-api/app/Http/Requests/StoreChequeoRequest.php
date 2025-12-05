<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreChequeoRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // Autenticación manejada por middleware
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            // Campos obligatorios
            'paciente_id'     => ['required', 'exists:pacientes,id'],
            'fecha'           => ['nullable', 'date', 'before_or_equal:today'],

            // Campos comunes
            'motivo'          => ['nullable', 'string', 'max:1000'],
            'diagnostico'     => ['nullable', 'string', 'max:2000'],
            'tratamiento'     => ['nullable', 'string', 'max:2000'],
            'tipo_atencion'   => ['nullable', 'string', 'in:normal,ocupacional,especial'],
            'tipo_chequeo_id' => ['nullable', 'integer', 'exists:tipos_chequeos,id'],

            // Campos especiales (ocupacional)
            'antiguedad'        => ['nullable', 'string', 'max:100'],
            'peso'              => ['nullable', 'numeric', 'min:0', 'max:500'],
            'talla'             => ['nullable', 'numeric', 'min:0', 'max:3'],
            'imc'               => ['nullable', 'numeric', 'min:0', 'max:100'],
            'pulso'             => ['nullable', 'integer', 'min:0', 'max:300'],
            't_arterial'        => ['nullable', 'string', 'max:20'],
            'fr'                => ['nullable', 'integer', 'min:0', 'max:100'],
            'spo2_prbpm'        => ['nullable', 'string', 'max:20'],
            'observaciones'     => ['nullable', 'string', 'max:2000'],
            'otras_observacion' => ['nullable', 'string', 'max:2000'],
            'conclusion'        => ['nullable', 'string', 'max:1000'],
            'recomendaciones'   => ['nullable', 'string', 'max:2000'],

            // Insumos utilizados
            'insumos'                    => ['nullable', 'array'],
            'insumos.*.insumo_id'        => ['required', 'exists:insumos,id'],
            'insumos.*.cantidad_usada'   => ['required', 'integer', 'min:1'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'paciente_id.required'       => 'El paciente es obligatorio.',
            'paciente_id.exists'         => 'El paciente seleccionado no existe.',
            'fecha.before_or_equal'      => 'La fecha no puede ser futura.',
            'tipo_atencion.in'           => 'El tipo de atención debe ser: normal, ocupacional o especial.',
            'peso.min'                   => 'El peso debe ser mayor a 0.',
            'peso.max'                   => 'El peso no puede exceder 500 kg.',
            'talla.min'                  => 'La talla debe ser mayor a 0.',
            'talla.max'                  => 'La talla no puede exceder 3 metros.',
            'insumos.*.insumo_id.exists' => 'Uno de los insumos seleccionados no existe.',
            'insumos.*.cantidad_usada.min' => 'La cantidad usada debe ser al menos 1.',
        ];
    }
}
