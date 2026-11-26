const HUES = [160, 80, 25, 250, 300, 50, 200];
const SMALL_WORDS = ['le', 'la', 'les', 'l', 'un', 'une', 'de', 'des', 'du', 'd', 'sous', 'et'];

function hashTitle(title: string): number {
    let hash = 0;

    for (const char of title) {
        hash = (hash * 31 + char.charCodeAt(0)) % 100000;
    }

    return hash;
}

function initials(title: string): string {
    const words = title
        .split(/[\s']+/)
        .filter((word) => word && !SMALL_WORDS.includes(word.toLowerCase()));

    return words
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');
}

export default function BookCover({
    title,
    className = 'h-14 w-10',
}: {
    title: string;
    className?: string;
}) {
    const hue = HUES[hashTitle(title) % HUES.length];

    return (
        <div
            aria-hidden="true"
            className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-sm font-serif text-sm font-semibold text-white shadow-sm ${className}`}
            style={{ backgroundColor: `oklch(0.42 0.09 ${hue})` }}
        >
            <span className="absolute inset-y-0 left-0 w-1 bg-black/20" />
            {initials(title)}
        </div>
    );
}