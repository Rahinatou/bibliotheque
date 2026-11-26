import { Head, Link, router, usePage } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import Pagination from '@/components/pagination';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import books from '@/routes/books';
import type { BreadcrumbItem } from '@/types';
import type { Book, BookFilters, Category, Paginated } from '@/types/library';
import BookCover from '@/components/book-coover';

type Props = {
    books: Paginated<Book>;
    filters: BookFilters;
    categories: Pick<Category, 'id' | 'name'>[];
    statuses: string[];
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard().url },
    { title: 'Livres', href: books.index().url },
];

const statusLabels: Record<string, string> = {
    available: 'Disponible',
    borrowed: 'Emprunté',
};

const ALL = 'all';

export default function Index({
    books: bookPage,
    filters,
    categories,
    statuses,
}: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [toDelete, setToDelete] = useState<Book | null>(null);
    const { auth } = usePage<{ auth: { user: { role: string } } }>().props;
    const isAdmin = auth.user.role === 'admin';

    // Recherche en direct avec délai (debounce)
    useEffect(() => {
        if (search === (filters.search ?? '')) {
            return;
        }

        const timer = setTimeout(() => applyFilters({ search }), 300);

        return () => clearTimeout(timer);
    }, [search]);

    function applyFilters(changes: Partial<BookFilters>) {
        const next = { ...filters, ...changes };

        const params = Object.fromEntries(
            Object.entries(next).filter(([, value]) => value),
        );

        router.get(books.index().url, params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }

    function confirmDelete() {
        if (!toDelete) {
            return;
        }

        router.delete(books.destroy(toDelete.id).url, {
            preserveScroll: true,
            onFinish: () => setToDelete(null),
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Livres" />

            <div className="flex flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Livres</h1>
                    <Button asChild>
                        <Link href={books.create()}>
                            <Plus className="size-4" />
                            Ajouter un livre
                        </Link>
                    </Button>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Rechercher un titre, auteur ou ISBN..."
                        className="sm:max-w-sm"
                    />

                    <Select
                        value={filters.category ?? ALL}
                        onValueChange={(value) =>
                            applyFilters({
                                category: value === ALL ? '' : value,
                            })
                        }
                    >
                        <SelectTrigger className="sm:w-52">
                            <SelectValue placeholder="Catégorie" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={ALL}>
                                Toutes les catégories
                            </SelectItem>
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

                    <Select
                        value={filters.status ?? ALL}
                        onValueChange={(value) =>
                            applyFilters({ status: value === ALL ? '' : value })
                        }
                    >
                        <SelectTrigger className="sm:w-44">
                            <SelectValue placeholder="Statut" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={ALL}>
                                Tous les statuts
                            </SelectItem>
                            {statuses.map((status) => (
                                <SelectItem key={status} value={status}>
                                    {statusLabels[status] ?? status}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Titre</TableHead>
                                <TableHead>ISBN</TableHead>
                                <TableHead>Catégorie</TableHead>
                                <TableHead>Année</TableHead>
                                <TableHead>Ex.</TableHead>
                                <TableHead>Statut</TableHead>
                                <TableHead className="text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {bookPage.data.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={7}
                                        className="h-24 text-center text-muted-foreground"
                                    >
                                        Aucun livre trouvé.
                                    </TableCell>
                                </TableRow>
                            )}

                            {bookPage.data.map((book) => (
                                <TableRow key={book.id} className="hover:bg-accent/50">
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <BookCover title={book.title} />
                                            <div className="min-w-0">
                                                <p className="truncate font-medium">{book.title}</p>
                                                <p className="truncate text-sm text-muted-foreground">
                                                    {book.author}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{book.author}</TableCell>
                                    <TableCell>{book.isbn}</TableCell>
                                    <TableCell>{book.category?.name}</TableCell>
                                    <TableCell>{book.published_year}</TableCell>
                                    <TableCell>{book.copies}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="outline"
                                            className={
                                                book.status === 'available'
                                                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                                                    : 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200'
                                            }
                                        >
                                            {statusLabels[book.status]}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex justify-end gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                            >
                                                <Link
                                                    href={books.edit(book.id)}
                                                    aria-label="Modifier"
                                                >
                                                    <Pencil className="size-4" />
                                                </Link>
                                            </Button>
                                            {isAdmin && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    aria-label="Supprimer"
                                                    onClick={() =>
                                                        setToDelete(book)
                                                    }
                                                >
                                                    <Trash2 className="size-4 text-destructive" />
                                                </Button>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
                    <p className="text-sm text-muted-foreground">
                        {bookPage.total === 0
                            ? '0 résultat'
                            : `${bookPage.from} à ${bookPage.to} sur ${bookPage.total} livres`}
                    </p>
                    <Pagination links={bookPage.links} />
                </div>
            </div>

            <AlertDialog
                open={toDelete !== null}
                onOpenChange={(open) => !open && setToDelete(null)}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Supprimer ce livre ?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            « {toDelete?.title} » sera définitivement supprimé.
                            Cette action est irréversible.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete}>
                            Supprimer
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AppLayout>
    );
}
