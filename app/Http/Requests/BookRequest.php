<?php

namespace App\Http\Requests;

use App\Models\Book;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class BookRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $book = $this->route('book');

        return $book
            ? $this->user()->can('update', $book)
            : $this->user()->can('create', Book::class);
    }

    public function rules(): array
    {
        // En édition, {book} existe dans la route : on ignore le livre courant pour l'unicité
        $book = $this->route('book');

        return [
            'title' => ['required', 'string', 'max:255'],
            'author' => ['required', 'string', 'max:255'],
            'isbn' => ['required', 'string', 'max:20', Rule::unique('books', 'isbn')->ignore($book)],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'published_year' => ['required', 'integer', 'between:1000,'.date('Y')],
            'copies' => ['required', 'integer', 'min:0', 'max:1000'],
            'status' => ['required', Rule::in(Book::STATUSES)],
            'description' => ['nullable', 'string', 'max:2000'],
        ];
    }

    public function messages(): array
    {
        return [
            'isbn.unique' => 'Cet ISBN existe déjà dans la bibliothèque.',
            'category_id.exists' => 'La catégorie choisie est invalide.',
        ];
    }
}
