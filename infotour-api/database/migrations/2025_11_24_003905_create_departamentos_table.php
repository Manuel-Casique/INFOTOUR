l<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('departamentos', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('nombre_departamento', 100)->nullable(); // Alias para compatibilidad
            $table->boolean('status')->default(1);
            $table->timestamps();
        });

        // Insertar departamentos de ejemplo
        DB::table('departamentos')->insert([
            ['nombre' => 'Sistemas', 'nombre_departamento' => 'Sistemas', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'Recursos Humanos', 'nombre_departamento' => 'Recursos Humanos', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'Contabilidad', 'nombre_departamento' => 'Contabilidad', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'Administración', 'nombre_departamento' => 'Administración', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'Operaciones', 'nombre_departamento' => 'Operaciones', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'Mantenimiento', 'nombre_departamento' => 'Mantenimiento', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'Recepción', 'nombre_departamento' => 'Recepción', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'Cocina', 'nombre_departamento' => 'Cocina', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'Limpieza', 'nombre_departamento' => 'Limpieza', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'Seguridad', 'nombre_departamento' => 'Seguridad', 'status' => 1, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }

    public function down()
    {
        Schema::dropIfExists('departamentos');
    }
};
