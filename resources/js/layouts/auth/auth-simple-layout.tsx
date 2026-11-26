import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="grid min-h-svh lg:grid-cols-2">
            {/* Panneau décoratif */}
            <div className="relative hidden flex-col justify-between overflow-hidden bg-sidebar p-10 text-sidebar-foreground lg:flex">
                <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-sidebar-primary/10" />
                <div className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-sidebar-accent" />

                <Link
                    href={home()}
                    className="relative z-10 flex items-center gap-3"
                >
                    <div className="flex size-10 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                        <AppLogoIcon className="size-6" />
                    </div>
                    <span className="font-serif text-xl font-semibold">
                        Bibliothèque
                    </span>
                </Link>

                <blockquote className="relative z-10 max-w-md space-y-3">
                    <p className="font-serif text-2xl leading-snug">
                        « Un livre est un jardin que l'on porte dans sa poche. »
                    </p>
                    <footer className="text-sm text-sidebar-foreground/70">
                        Proverbe arabe
                    </footer>
                </blockquote>
            </div>

            {/* Formulaire */}
            <div className="flex flex-col items-center justify-center bg-background p-6 md:p-10">
                <div className="w-full max-w-sm">
                    <div className="flex flex-col gap-8">
                        <div className="flex flex-col items-center gap-4">
                            <Link
                                href={home()}
                                className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground lg:hidden"
                            >
                                <AppLogoIcon className="size-7" />
                                <span className="sr-only">{title}</span>
                            </Link>

                            <div className="space-y-2 text-center">
                                <h1 className="text-2xl font-semibold">{title}</h1>
                                <p className="text-sm text-muted-foreground">
                                    {description}
                                </p>
                            </div>
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}