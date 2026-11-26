<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Book extends Model
{
    use HasFactory;

    public const STATUSES = ['available', 'borrowed'];

    protected $fillable = [
        'title', 'author', 'isbn', 'category_id',
        'published_year', 'copies', 'status', 'description',
    ];

    protected function casts(): array
    {
        return [
            'published_year' => 'integer',
            'copies' => 'integer',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Scope de filtrage : Book::query()->filter($filters)
     * Chaque filtre est optionnel et s'ajoute seulement s'il est rempli.
     */
    public function scopeFilter(Builder $query, array $filters): Builder
    {
        return $query
            ->when($filters['search'] ?? null, function (Builder $q, string $search) {
                // Groupé dans une closure pour ne pas casser les autres conditions
                $q->where(function (Builder $q) use ($search) {
                    $q->where('title', 'ILIKE', "%{$search}%")
                        ->orWhere('author', 'ILIKE', "%{$search}%")
                        ->orWhere('isbn', 'ILIKE', "%{$search}%");
                });
            })
            ->when($filters['category'] ?? null, fn (Builder $q, $id) => $q->where('category_id', $id))
            ->when($filters['status'] ?? null, fn (Builder $q, $status) => $q->where('status', $status));
    }
}
