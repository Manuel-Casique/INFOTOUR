<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // tipo_documento
        Schema::create('tipo_documento', function (Blueprint $table) {
            $table->id();
            $table->string('tipo', 50);
            $table->tinyInteger('status')->default(1);
        });

        // tipos_pacientes
        Schema::create('tipos_pacientes', function (Blueprint $table) {
            $table->id();
            $table->string('tipo', 100);
            $table->tinyInteger('status')->default(1);
        });

        // gerencia
        Schema::create('gerencia', function (Blueprint $table) {
            $table->id();
            $table->string('nombre_gerencia', 100);
            $table->date('fecha_creacion')->nullable();
            $table->tinyInteger('status')->default(1);
        });

        // departamento
        Schema::create('departamento', function (Blueprint $table) {
            $table->id();
            $table->foreignId('gerencia_id')->constrained('gerencia');
            $table->string('nombre_departamento', 100);
            $table->date('fecha_creacion')->nullable();
            $table->tinyInteger('status')->default(1);
        });

        // tipos_chequeos
        Schema::create('tipos_chequeos', function (Blueprint $table) {
            $table->id();
            $table->string('tipo_chequeo', 100);
            $table->tinyInteger('es_especial')->default(0);
            $table->tinyInteger('status')->default(1);
        });

        // insumos
        Schema::create('insumos', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 150);
            $table->text('descripcion')->nullable();
            $table->integer('cantidad_actual')->default(0);
            $table->tinyInteger('status')->default(1);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('insumos');
        Schema::dropIfExists('tipos_chequeos');
        Schema::dropIfExists('departamento');
        Schema::dropIfExists('gerencia');
        Schema::dropIfExists('tipos_pacientes');
        Schema::dropIfExists('tipo_documento');
    }
};
