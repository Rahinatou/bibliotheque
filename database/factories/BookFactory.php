<?php

namespace Database\Factories;

use App\Models\Book;
use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Book>
 */
class BookFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(3),
            'author' => fake()->name(),
            'isbn' => fake()->unique()->isbn13(),
            'category_id' => Category::factory(),
            'published_year' => fake()->numberBetween(1950, (int) date('Y')),
            'copies' => fake()->numberBetween(1, 10),
            'status' => fake()->randomElement(['available', 'borrowed']),
            'description' => fake()->optional()->paragraph(),
        ];
    }
}
