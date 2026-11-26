<?php

namespace App\Http\Controllers;

use App\Http\Requests\BookRequest;
use App\Models\Book;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class BookController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Book::class);
        $filters = $request->only(['search', 'category', 'status']);

        $books = Book::query()
            ->with('category:id,name')
            ->filter($filters)
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('books/index', [
            'books' => $books,
            'filters' => $filters,
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'statuses' => Book::STATUSES,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        Gate::authorize('create', Book::class);

        return Inertia::render('books/create', [
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'statuses' => Book::STATUSES,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(BookRequest $request)
    {
        Book::create($request->validated());

        return redirect()
            ->route('books.index')
            ->with('success', 'Le livre a été ajouté avec succès.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Book $book): Response
    {
        Gate::authorize('update', $book);

        return Inertia::render('books/edit', [
            'book' => $book,
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'statuses' => Book::STATUSES,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(BookRequest $request, Book $book)
    {
        $book->update($request->validated());

        return redirect()
            ->route('books.index')
            ->with('success', 'Le livre a été mis à jour.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Book $book)
    {
        Gate::authorize('delete', $book);
        $book->delete();

        return redirect()
            ->route('books.index')
            ->with('success', 'Le livre a été supprimé.');
    }
}
