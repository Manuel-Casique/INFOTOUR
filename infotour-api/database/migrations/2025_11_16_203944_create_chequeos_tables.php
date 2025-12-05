<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // chequeos
        Schema::create('chequeos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('paciente_id')->constrained('pacientes');
            $table->foreignId('profesional_id')->constrained('users'); // médico / usuario del sistema
            $table->timestamp('fecha_hora');
            $table->foreignId('tipo_chequeo_id')->constrained('tipos_chequeos');
            $table->string('status', 50)->default('activo');
        });

        // chequeos_comunes_detalles (PK = chequeo_id)
        Schema::create('chequeos_comunes_detalles', function (Blueprint $table) {
            $table->foreignId('chequeo_id')->primary()->constrained('chequeos')->cascadeOnDelete();
            $table->text('causa')->nullable();
            $table->text('descripcion')->nullable();
            $table->text('observacion')->nullable();
            $table->text('tratamiento')->nullable();
            $table->string('status', 50)->default('activo');
        });

        // chequeos_especiales_detalles (PK = chequeo_id)
        Schema::create('chequeos_especiales_detalles', function (Blueprint $table) {
            $table->foreignId('chequeo_id')->primary()->constrained('chequeos')->cascadeOnDelete();
            $table->string('antiguedad', 100)->nullable();
            $table->decimal('peso', 16, 2)->nullable();
            $table->decimal('talla', 10, 2)->nullable();
            $table->decimal('imc', 6, 2)->nullable();
            $table->integer('pulso')->nullable();
            $table->string('t_arterial', 20)->nullable();
            $table->integer('fr')->nullable();
            $table->string('spo2_prbpm', 20)->nullable();
            $table->text('observaciones')->nullable();
            $table->text('otras_observacion')->nullable();
            $table->text('conclusion')->nullable();
            $table->text('recomendaciones')->nullable();
        });

        // chequeo_insumos
        Schema::create('chequeo_insumos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('chequeo_id')->constrained('chequeos')->cascadeOnDelete();
            $table->foreignId('insumo_id')->constrained('insumos');
            $table->integer('cantidad_usada')->default(0);
            $table->tinyInteger('status')->default(1);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('chequeo_insumos');
        Schema::dropIfExists('chequeos_especiales_detalles');
        Schema::dropIfExists('chequeos_comunes_detalles');
        Schema::dropIfExists('chequeos');
    }
};
