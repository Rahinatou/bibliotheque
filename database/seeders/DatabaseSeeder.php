<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
            'role' => User::ROLE_ADMIN,
        ]);

        User::factory()->create([
            'name' => 'Bibliothécaire',
            'email' => 'librarian@example.com',
            'password' => bcrypt('password'),
            'role' => User::ROLE_LIBRARIAN,
        ]);

        $this->call([
            CategorySeeder::class,
            BookSeeder::class,
        ]);
    }
}
