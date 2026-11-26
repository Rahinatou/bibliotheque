<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request): Response
    {
        // Un simple membre n'a pas à voir les chiffres du back-office
        if (! $request->user()->isStaff()) {
            return Inertia::render('dashboard', [
                'stats' => null,
                'recentBooks' => [],
                'byCategory' => [],
            ]);
        }

        return Inertia::render('dashboard', [
            'stats' => [
                'books' => Book::count(),
                'copies' => (int) Book::sum('copies'),
                'borrowed' => Book::where('status', 'borrowed')->count(),
                'categories' => Category::count(),
            ],
            'recentBooks' => Book::with('category:id,name')
                ->latest()
                ->take(5)
                ->get(['id', 'title', 'author', 'category_id', 'status']),
            'byCategory' => Category::withCount('books')
                ->orderByDesc('books_count')
                ->get(['id', 'name']),
        ]);
    }
}
