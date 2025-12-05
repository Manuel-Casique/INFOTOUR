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

        if (!$adminRole) {
            return;
        }

        User::updateOrCreate(
            ['username' => 'admin'],
            [
                'name'     => 'Administrador INFOTOUR',
                'email'    => 'admin@infotour.local',
                'password' => Hash::make('admin123'), // cámbiala luego
                'role_id'  => $adminRole->id,
                'status'   => true,
            ]
        );
    }
}
