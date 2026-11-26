import { Head } from '@inertiajs/react';
import BookForm from '@/components/book-form';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import books from '@/routes/books';
import type { BreadcrumbItem } from '@/types';
import type { Book, Category } from '@/types/library';

type Props = {
    book: Book;
    categories: Pick<Category, 'id' | 'name'>[];
    statuses: string[];
};

export default function Edit({ book, categories, statuses }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: dashboard().url },
        { title: 'Livres', href: books.index().url },
        { title: 'Modifier', href: books.edit(book.id).url },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Modifier : ${book.title}`} />

            <div className="flex flex-col gap-4 p-4">
                <h1 className="text-2xl font-semibold">
                    Modifier « {book.title} »
                </h1>
                <BookForm
                    book={book}
                    categories={categories}
                    statuses={statuses}
                />
            </div>
        </AppLayout>
    );
}
