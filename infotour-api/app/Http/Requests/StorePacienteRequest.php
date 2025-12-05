<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePacienteRequest extends FormRequest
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
            // Persona - Obligatorios
            'tipo_documento_id'    => ['required', 'exists:tipo_documento,id'],
            'first_name'           => ['required', 'string', 'max:100'],
            'last_name'            => ['required', 'string', 'max:100'],
            'document'             => ['required', 'string', 'max:30', 'unique:personas,document'],
            
            // Persona - Opcionales
            'gender'               => ['nullable', 'in:M,F'],
            'birthdate'            => ['nullable', 'date', 'before:today'],
            'nivel_universitario'  => ['nullable', 'string', 'max:100'],
            'estado_civil'         => ['nullable', 'string', 'max:100'],
            'profesion'            => ['nullable', 'string', 'max:150'],
            'direccion'            => ['nullable', 'string', 'max:255'],
            'status'               => ['nullable', 'boolean'],
            
            // Paciente
            'tipo_paciente_id'     => ['required', 'exists:tipos_pacientes,id'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'tipo_documento_id.required' => 'El tipo de documento es obligatorio.',
            'tipo_documento_id.exists'   => 'El tipo de documento seleccionado no es válido.',
            'first_name.required'        => 'El nombre es obligatorio.',
            'last_name.required'         => 'El apellido es obligatorio.',
            'document.required'          => 'El número de documento es obligatorio.',
            'document.unique'            => 'Este documento ya está registrado.',
            'gender.in'                  => 'El género debe ser M o F.',
            'birthdate.before'           => 'La fecha de nacimiento debe ser anterior a hoy.',
            'tipo_paciente_id.required'  => 'El tipo de paciente es obligatorio.',
            'tipo_paciente_id.exists'    => 'El tipo de paciente seleccionado no es válido.',
        ];
    }
}
