<?php

use App\Models\Book;
use App\Models\Category;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;


function userWithRole(string $role): User
{
    return User::factory()->create(['role' => $role]);
}

function bookPayload(array $overrides = []): array
{
    return array_merge([
        'title' => 'Les Soleils des indépendances',
        'author' => 'Ahmadou Kourouma',
        'isbn' => '9782020000001',
        'category_id' => Category::factory()->create()->id,
        'published_year' => 1968,
        'copies' => 2,
        'status' => 'available',
        'description' => null,
    ], $overrides);
}

test('un visiteur est redirigé vers la connexion', function () {
    $this->get('/books')->assertRedirect('/login');
});

test('un membre ne peut pas accéder aux livres', function () {
    $this->actingAs(userWithRole('member'))->get('/books')->assertForbidden();
});

test('un bibliothécaire peut lister les livres', function () {
    Book::factory()->create(['category_id' => Category::factory()->create()->id]);

    $this->actingAs(userWithRole('librarian'))
        ->get('/books')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('books/index')
            ->has('books.data', 1));
});

test('un bibliothécaire peut créer un livre', function () {
    $this->actingAs(userWithRole('librarian'))
        ->post('/books', bookPayload())
        ->assertRedirect('/books')
        ->assertSessionHas('success');

    $this->assertDatabaseHas('books', ['isbn' => '9782020000001']);
});

test('un ISBN déjà utilisé est refusé', function () {
    $category = Category::factory()->create();
    Book::factory()->create(['isbn' => '9782020000001', 'category_id' => $category->id]);

    $this->actingAs(userWithRole('admin'))
        ->post('/books', bookPayload(['category_id' => $category->id]))
        ->assertSessionHasErrors('isbn');
});

test('un bibliothécaire ne peut pas supprimer un livre', function () {
    $book = Book::factory()->create(['category_id' => Category::factory()->create()->id]);

    $this->actingAs(userWithRole('librarian'))
        ->delete("/books/{$book->id}")
        ->assertForbidden();

    $this->assertDatabaseHas('books', ['id' => $book->id]);
});

test('un admin peut supprimer un livre', function () {
    $book = Book::factory()->create(['category_id' => Category::factory()->create()->id]);

    $this->actingAs(userWithRole('admin'))
        ->delete("/books/{$book->id}")
        ->assertRedirect('/books');

    $this->assertDatabaseMissing('books', ['id' => $book->id]);
});

test('la recherche filtre les livres', function () {
    $category = Category::factory()->create();
    Book::factory()->create(['title' => 'Dune', 'category_id' => $category->id]);
    Book::factory()->create(['title' => 'Fondation', 'category_id' => $category->id]);

    $this->actingAs(userWithRole('admin'))
        ->get('/books?search=dun')
        ->assertInertia(fn (Assert $page) => $page
            ->has('books.data', 1)
            ->where('books.data.0.title', 'Dune'));
});

test('un membre ne reçoit pas les statistiques du dashboard', function () {
    $this->actingAs(userWithRole('member'))
        ->get('/dashboard')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('stats', null));
});
