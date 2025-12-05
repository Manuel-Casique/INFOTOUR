<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        // PERSONAS
        Schema::table('personas', function (Blueprint $table) {
            if (!Schema::hasColumn('personas', 'created_at')) {
                $table->timestamp('created_at')->nullable();
            }
            if (!Schema::hasColumn('personas', 'updated_at')) {
                $table->timestamp('updated_at')->nullable();
            }
        });

        // PACIENTES
        Schema::table('pacientes', function (Blueprint $table) {
            if (!Schema::hasColumn('pacientes', 'created_at')) {
                $table->timestamp('created_at')->nullable();
            }
            if (!Schema::hasColumn('pacientes', 'updated_at')) {
                $table->timestamp('updated_at')->nullable();
            }
        });

        // CHEQUEOS
        Schema::table('chequeos', function (Blueprint $table) {
            if (!Schema::hasColumn('chequeos', 'created_at')) {
                $table->timestamp('created_at')->nullable();
            }
            if (!Schema::hasColumn('chequeos', 'updated_at')) {
                $table->timestamp('updated_at')->nullable();
            }
        });

        // DETALLES COMUN
        Schema::table('chequeos_comunes_detalles', function (Blueprint $table) {
            if (!Schema::hasColumn('chequeos_comunes_detalles', 'created_at')) {
                $table->timestamp('created_at')->nullable();
            }
            if (!Schema::hasColumn('chequeos_comunes_detalles', 'updated_at')) {
                $table->timestamp('updated_at')->nullable();
            }
        });

        // DETALLES ESPECIAL
        Schema::table('chequeos_especiales_detalles', function (Blueprint $table) {
            if (!Schema::hasColumn('chequeos_especiales_detalles', 'created_at')) {
                $table->timestamp('created_at')->nullable();
            }
            if (!Schema::hasColumn('chequeos_especiales_detalles', 'updated_at')) {
                $table->timestamp('updated_at')->nullable();
            }
        });

        // INSUMOS
        Schema::table('insumos', function (Blueprint $table) {
            if (!Schema::hasColumn('insumos', 'created_at')) {
                $table->timestamp('created_at')->nullable();
            }
            if (!Schema::hasColumn('insumos', 'updated_at')) {
                $table->timestamp('updated_at')->nullable();
            }
        });
    }

    public function down()
    {
        Schema::table('personas', function (Blueprint $table) {
            $table->dropColumn(['created_at', 'updated_at']);
        });
        Schema::table('pacientes', function (Blueprint $table) {
            $table->dropColumn(['created_at', 'updated_at']);
        });
        Schema::table('chequeos', function (Blueprint $table) {
            $table->dropColumn(['created_at', 'updated_at']);
        });
        Schema::table('chequeos_comunes_detalles', function (Blueprint $table) {
            $table->dropColumn(['created_at', 'updated_at']);
        });
        Schema::table('chequeos_especiales_detalles', function (Blueprint $table) {
            $table->dropColumn(['created_at', 'updated_at']);
        });
        Schema::table('insumos', function (Blueprint $table) {
            $table->dropColumn(['created_at', 'updated_at']);
        });
    }
};
