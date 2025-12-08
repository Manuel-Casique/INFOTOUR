<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::where('rol', 'Admin')->first();
        $userRole = Role::where('rol', 'Usuario')->first();

        if (!$adminRole || !$userRole) {
            $this->command->error('❌ No se encontraron los roles necesarios');
            return;
        }

        // Admin principal
        User::updateOrCreate(
            ['username' => 'admin'],
            [
                'name'     => 'Administrador INFOTOUR',
                'email'    => 'admin@infotour.local',
                'password' => Hash::make('admin123'),
                'role_id'  => $adminRole->id,
                'status'   => true,
            ]
        );

        // Doctor principal
        User::updateOrCreate(
            ['username' => 'drluisgarcia'],
            [
                'name'     => 'Dr. Luis García',
                'email'    => 'luis.garcia@infotour.local',
                'password' => Hash::make('doctor123'),
                'role_id'  => $userRole->id,
                'status'   => true,
            ]
        );

        // Enfermera
        User::updateOrCreate(
            ['username' => 'anatorres'],
            [
                'name'     => 'Ana Torres - Enfermera',
                'email'    => 'ana.torres@infotour.local',
                'password' => Hash::make('enfermera123'),
                'role_id'  => $userRole->id,
                'status'   => true,
            ]
        );

        // Usuario de recepción
        User::updateOrCreate(
            ['username' => 'recepcion'],
            [
                'name'     => 'María Rodríguez - Recepción',
                'email'    => 'recepcion@infotour.local',
                'password' => Hash::make('recepcion123'),
                'role_id'  => $userRole->id,
                'status'   => true,
            ]
        );

        $this->command->info('✅ Se crearon 4 usuarios de prueba:');
        $this->command->info('   👤 admin / admin123 (Admin)');
        $this->command->info('   👨‍⚕️ drluisgarcia / doctor123 (Usuario)');
        $this->command->info('   👩‍⚕️ anatorres / enfermera123 (Usuario)');
        $this->command->info('   👩‍💼 recepcion / recepcion123 (Usuario)');
    }
}
