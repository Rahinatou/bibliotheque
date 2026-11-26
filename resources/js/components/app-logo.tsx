import { Library } from 'lucide-react';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <Library className="size-5" />
            </div>
            <div className="ml-1 grid flex-1 text-left leading-tight">
                <span className="truncate font-serif text-base font-semibold">
                    Bibliothèque
                </span>
                <span className="truncate text-xs text-sidebar-foreground/60">
                    Espace de gestion
                </span>
            </div>
        </>
    );
}