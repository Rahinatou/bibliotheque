export type Category = {
    id: number;
    name: string;
    slug?: string;
    books_count?: number;
};

export type Book = {
    id: number;
    title: string;
    author: string;
    isbn: string;
    category_id: number;
    category?: Pick<Category, 'id' | 'name'>;
    published_year: number;
    copies: number;
    status: 'available' | 'borrowed';
    description: string | null;
};

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    links: PaginationLink[];
};

export type BookFilters = {
    search?: string;
    category?: string;
    status?: string;
};
