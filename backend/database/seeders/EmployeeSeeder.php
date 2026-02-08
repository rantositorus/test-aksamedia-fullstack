<?php

namespace Database\Seeders;

use App\Models\Division;
use App\Models\Employee;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EmployeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $divisions = Division::all();

        if ($divisions->isEmpty()) {
            $this->command->warn('No divisions found. Please run DivisionSeeder first.');
            return;
        }

        $positions = [
            'Junior Developer',
            'Senior Developer',
            'Lead Developer',
            'Manager',
            'Team Lead',
            'Designer',
            'QA Engineer',
            'DevOps Engineer',
        ];

        for ($i = 0; $i < 20; $i++) {
            Employee::create([
                'name' => fake()->name(),
                'phone' => fake()->phoneNumber(),
                'division_id' => $divisions->random()->id,
                'position' => fake()->randomElement($positions),
                'image' => 'employees/' . fake()->uuid() . '.jpg',
            ]);
        }
    }
}
