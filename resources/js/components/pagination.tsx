import { Link } from '@inertiajs/react';
import type { PaginationLink } from '@/types/library';

export default function Pagination({ links }: { links: PaginationLink[] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <nav
            className="flex flex-wrap items-center gap-1"
            aria-label="Pagination"
        >
            {links.map((link, index) => {
                const label = link.label
                    .replace('&laquo; Previous', '«')
                    .replace('Next &raquo;', '»');

                const className =
                    'min-w-9 rounded-md border px-3 py-1.5 text-center text-sm ' +
                    (link.active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'hover:bg-accent') +
                    (link.url === null
                        ? ' pointer-events-none opacity-50'
                        : '');

                return link.url === null ? (
                    <span key={index} className={className}>
                        {label}
                    </span>
                ) : (
                    <Link
                        key={index}
                        href={link.url}
                        className={className}
                        preserveScroll
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}
