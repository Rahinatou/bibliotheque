import { Head, Link } from '@inertiajs/react';
import { BookCheck, Copy, Library, Tags } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import BookCover from '@/components/book-coover';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import books from '@/routes/books';
import type { BreadcrumbItem } from '@/types';

type Props = {
    stats: {
        books: number;
        copies: number;
        borrowed: number;
        categories: number;
    } | null;
    recentBooks: {
        id: number;
        title: string;
        author: string;
        status: 'available' | 'borrowed';
        category?: { id: number; name: string };
    }[];
    byCategory: { id: number; name: string; books_count: number }[];
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard().url },
];

function StatCard({
    label,
    value,
    icon: Icon,
    tone,
}: {
    label: string;
    value: number;
    icon: LucideIcon;
    tone: string;
}) {
    return (
        <div className="flex items-center gap-4 rounded-xl border bg-card p-5 shadow-sm">
            <div className={`flex size-12 items-center justify-center rounded-full ${tone}`}>
                <Icon className="size-6" />
            </div>
            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="font-serif text-3xl font-semibold">{value}</p>
            </div>
        </div>
    );
}

export default function Dashboard({ stats, recentBooks, byCategory }: Props) {
    const maxCount = Math.max(1, ...byCategory.map((c) => c.books_count));

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex flex-col gap-6 p-4">
                <div>
                    <h1 className="text-3xl font-semibold">Tableau de bord</h1>
                    <p className="text-muted-foreground">
                        Un aperçu de votre bibliothèque.
                    </p>
                </div>

                {stats === null ? (
                    <div className="rounded-xl border bg-card p-8 text-center">
                        <Library className="mx-auto mb-3 size-10 text-muted-foreground" />
                        <p className="font-serif text-lg">Bienvenue dans la bibliothèque</p>
                        <p className="text-sm text-muted-foreground">
                            Votre compte n'a pas accès à la gestion du catalogue.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <StatCard
                                label="Livres"
                                value={stats.books}
                                icon={Library}
                                tone="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                            />
                            <StatCard
                                label="Exemplaires"
                                value={stats.copies}
                                icon={Copy}
                                tone="bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200"
                            />
                            <StatCard
                                label="Empruntés"
                                value={stats.borrowed}
                                icon={BookCheck}
                                tone="bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200"
                            />
                            <StatCard
                                label="Catégories"
                                value={stats.categories}
                                icon={Tags}
                                tone="bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200"
                            />
                        </div>

                        <div className="grid gap-6 lg:grid-cols-2">
                            <section className="rounded-xl border bg-card p-5 shadow-sm">
                                <h2 className="mb-4 text-lg font-semibold">
                                    Derniers livres ajoutés
                                </h2>
                                {recentBooks.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        Aucun livre pour le moment.
                                    </p>
                                ) : (
                                    <ul className="divide-y">
                                        {recentBooks.map((book) => (
                                            <li
                                                key={book.id}
                                                className="flex items-center gap-3 py-3"
                                            >
                                                <BookCover title={book.title} />
                                                <div className="min-w-0 flex-1">
                                                    <Link
                                                        href={books.edit(book.id)}
                                                        className="block truncate font-medium hover:underline"
                                                    >
                                                        {book.title}
                                                    </Link>
                                                    <p className="truncate text-sm text-muted-foreground">
                                                        {book.author} · {book.category?.name}
                                                    </p>
                                                </div>
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        book.status === 'available'
                                                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                                                            : 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200'
                                                    }
                                                >
                                                    {book.status === 'available'
                                                        ? 'Disponible'
                                                        : 'Emprunté'}
                                                </Badge>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>

                            <section className="rounded-xl border bg-card p-5 shadow-sm">
                                <h2 className="mb-4 text-lg font-semibold">
                                    Livres par catégorie
                                </h2>
                                <ul className="space-y-4">
                                    {byCategory.map((category) => (
                                        <li key={category.id}>
                                            <div className="mb-1 flex justify-between text-sm">
                                                <span>{category.name}</span>
                                                <span className="text-muted-foreground">
                                                    {category.books_count}
                                                </span>
                                            </div>
                                            <div className="h-2 overflow-hidden rounded-full bg-muted">
                                                <div
                                                    className="h-full rounded-full bg-primary"
                                                    style={{
                                                        width: `${(category.books_count / maxCount) * 100}%`,
                                                    }}
                                                />
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>
                    </>
                )}
            </div>
        </AppLayout>
    );
}