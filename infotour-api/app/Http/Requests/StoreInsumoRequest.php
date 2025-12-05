<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreInsumoRequest extends FormRequest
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
            'nombre'          => ['required', 'string', 'max:150', 'unique:insumos,nombre'],
            'descripcion'     => ['nullable', 'string', 'max:1000'],
            'cantidad_actual' => ['required', 'integer', 'min:0'],
            'status'          => ['nullable', 'boolean'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'nombre.required'          => 'El nombre del insumo es obligatorio.',
            'nombre.unique'            => 'Ya existe un insumo con este nombre.',
            'nombre.max'               => 'El nombre no puede exceder 150 caracteres.',
            'cantidad_actual.required' => 'La cantidad es obligatoria.',
            'cantidad_actual.min'      => 'La cantidad no puede ser negativa.',
        ];
    }
}
