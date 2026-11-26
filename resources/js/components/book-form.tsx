import { useForm } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import books from '@/routes/books';
import type { Book, Category } from '@/types/library';

type Props = {
    book?: Book;
    categories: Pick<Category, 'id' | 'name'>[];
    statuses: string[];
};

const statusLabels: Record<string, string> = {
    available: 'Disponible',
    borrowed: 'Emprunté',
};

export default function BookForm({ book, categories, statuses }: Props) {
    const isEdit = book !== undefined;

    const form = useForm({
        title: book?.title ?? '',
        author: book?.author ?? '',
        isbn: book?.isbn ?? '',
        category_id: book ? String(book.category_id) : '',
        published_year: book ? String(book.published_year) : '',
        copies: book ? String(book.copies) : '1',
        status: book?.status ?? 'available',
        description: book?.description ?? '',
    });

    function submit(e: FormEvent) {
        e.preventDefault();

        if (isEdit) {
            form.put(books.update(book.id).url);
        } else {
            form.post(books.store().url);
        }
    }

    return (
        <form onSubmit={submit} className="grid max-w-2xl gap-5">
            <div className="grid gap-2">
                <Label htmlFor="title">Titre</Label>
                <Input
                    id="title"
                    value={form.data.title}
                    onChange={(e) => form.setData('title', e.target.value)}
                />
                <InputError message={form.errors.title} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="author">Auteur</Label>
                <Input
                    id="author"
                    value={form.data.author}
                    onChange={(e) => form.setData('author', e.target.value)}
                />
                <InputError message={form.errors.author} />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                    <Label htmlFor="isbn">ISBN</Label>
                    <Input
                        id="isbn"
                        value={form.data.isbn}
                        onChange={(e) => form.setData('isbn', e.target.value)}
                    />
                    <InputError message={form.errors.isbn} />
                </div>

                <div className="grid gap-2">
                    <Label>Catégorie</Label>
                    <Select
                        value={form.data.category_id}
                        onValueChange={(value) =>
                            form.setData('category_id', value)
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Choisir une catégorie" />
                        </SelectTrigger>
                        <SelectContent>
                            {categories.map((category) => (
                                <SelectItem
                                    key={category.id}
                                    value={String(category.id)}
                                >
                                    {category.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={form.errors.category_id} />
                </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
                <div className="grid gap-2">
                    <Label htmlFor="published_year">Année de publication</Label>
                    <Input
                        id="published_year"
                        type="number"
                        value={form.data.published_year}
                        onChange={(e) =>
                            form.setData('published_year', e.target.value)
                        }
                    />
                    <InputError message={form.errors.published_year} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="copies">Exemplaires</Label>
                    <Input
                        id="copies"
                        type="number"
                        min={0}
                        value={form.data.copies}
                        onChange={(e) => form.setData('copies', e.target.value)}
                    />
                    <InputError message={form.errors.copies} />
                </div>

                <div className="grid gap-2">
                    <Label>Statut</Label>
                    <Select
                        value={form.data.status}
                        onValueChange={(value) =>
                            form.setData(
                                'status',
                                value as 'available' | 'borrowed',
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {statuses.map((status) => (
                                <SelectItem key={status} value={status}>
                                    {statusLabels[status] ?? status}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={form.errors.status} />
                </div>
            </div>

            <div className="grid gap-2">
                <Label htmlFor="description">Description (facultatif)</Label>
                <Textarea
                    id="description"
                    rows={4}
                    value={form.data.description}
                    onChange={(e) =>
                        form.setData('description', e.target.value)
                    }
                />
                <InputError message={form.errors.description} />
            </div>

            <div className="flex items-center gap-3">
                <Button type="submit" disabled={form.processing}>
                    {form.processing
                        ? 'Enregistrement...'
                        : isEdit
                          ? 'Mettre à jour'
                          : 'Enregistrer'}
                </Button>
                <Button variant="outline" asChild>
                    <Link href={books.index()}>Annuler</Link>
                </Button>
            </div>
        </form>
    );
}
