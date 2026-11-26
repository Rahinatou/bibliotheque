<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Category::class);
        $search = $request->string('search')->toString();

        $categories = Category::query()
            ->withCount('books')
            ->when($search, fn ($q) => $q->where('name', 'ILIKE', "%{$search}%"))
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('categories/index', [
            'categories' => $categories,
            'filters' => ['search' => $search],
        ]);
    }

    public function store(Request $request)
    {
        Gate::authorize('create', Category::class);
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100', 'unique:categories,name'],
        ]);

        Category::create($data);

        return back()->with('success', 'Catégorie créée.');
    }

    public function update(Request $request, Category $category)
    {
        Gate::authorize('update', $category);
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100', Rule::unique('categories', 'name')->ignore($category)],
        ]);

        $category->update($data);

        return back()->with('success', 'Catégorie mise à jour.');
    }

    public function destroy(Category $category)
    {
        Gate::authorize('delete', $category);
        if ($category->books()->exists()) {
            return back()->with('error', 'Impossible de supprimer une catégorie qui contient des livres.');
        }

        $category->delete();

        return back()->with('success', 'Catégorie supprimée.');
    }
}
