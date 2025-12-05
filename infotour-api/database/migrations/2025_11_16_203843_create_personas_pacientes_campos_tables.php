<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // personas
        Schema::create('personas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tipo_documento_id')->constrained('tipo_documento');
            $table->string('first_name', 100);
            $table->string('last_name', 100);
            $table->string('document', 30)->unique();
            $table->char('gender', 1)->nullable(); // M/F
            $table->date('birthdate')->nullable();
            $table->string('nivel_universitario', 100)->nullable();
            $table->string('estado_civil', 50)->nullable();
            $table->string('profesion', 100)->nullable();
            $table->text('direccion')->nullable();
            $table->tinyInteger('status')->default(1);
        });

        // pacientes
        Schema::create('pacientes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('persona_id')->constrained('personas');
            $table->foreignId('tipo_paciente_id')->constrained('tipos_pacientes');
            $table->foreignId('departamento_id')->nullable()->constrained('departamento');
            $table->tinyInteger('status')->default(1);
        });

        // campos_tipos (definición de campos dinámicos por tipo de paciente)
        Schema::create('campos_tipos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tipo_paciente_id')->constrained('tipos_pacientes');
            $table->string('nombre_campo', 100);
            $table->string('tipo_campo', 50); // ej: text, number, select...
            $table->tinyInteger('status')->default(1);
        });

        // campos (valores concretos por paciente)
        Schema::create('campos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('paciente_id')->constrained('pacientes');
            $table->foreignId('campo_tipo_id')->constrained('campos_tipos');
            $table->text('dato')->nullable();
            $table->tinyInteger('status')->default(1);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('campos');
        Schema::dropIfExists('campos_tipos');
        Schema::dropIfExists('pacientes');
        Schema::dropIfExists('personas');
    }
};
