import { Head } from '@inertiajs/react';
import BookForm from '@/components/book-form';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import books from '@/routes/books';
import type { BreadcrumbItem } from '@/types';
import type { Category } from '@/types/library';

type Props = {
    categories: Pick<Category, 'id' | 'name'>[];
    statuses: string[];
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard().url },
    { title: 'Livres', href: books.index().url },
    { title: 'Ajouter', href: books.create().url },
];

export default function Create({ categories, statuses }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Ajouter un livre" />

            <div className="max-w-3xl rounded-xl border bg-card p-6 shadow-sm">
                <h1 className="text-2xl font-semibold">Ajouter un livre</h1>
                <BookForm categories={categories} statuses={statuses} />
            </div>
        </AppLayout>
    );
}
