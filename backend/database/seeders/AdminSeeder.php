<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::firstOrCreate([
            'username' => 'admin',
        ], [
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'phone' => '08123456789',
            'password' => Hash::make('pastibisa'),
        ]);
    }
}
