<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // username opcional pero único
            $table->string('username', 50)->unique()->after('id');

            // rol_id -> roles.id
            $table->unsignedBigInteger('role_id')->nullable()->after('username');

            $table->boolean('status')->default(true)->after('role_id');

            $table->foreign('role_id')->references('id')->on('roles');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['role_id']);
            $table->dropColumn(['username', 'role_id', 'status']);
        });
    }
};
