import { usePage } from '@inertiajs/react';
import { CheckCircle2, X, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

type Flash = {
    success?: string | null;
    error?: string | null;
};

type Message = {
    type: 'success' | 'error';
    text: string;
};

export default function FlashMessages() {
    const { flash } = usePage<{ flash: Flash }>().props;
    const [message, setMessage] = useState<Message | null>(null);

    useEffect(() => {
        if (flash?.success) {
            setMessage({ type: 'success', text: flash.success });
        } else if (flash?.error) {
            setMessage({ type: 'error', text: flash.error });
        } else {
            setMessage(null);
            return;
        }

        const timer = setTimeout(() => setMessage(null), 5000);

        return () => clearTimeout(timer);
    }, [flash]);

    if (!message) {
        return null;
    }

    const isSuccess = message.type === 'success';

    return (
        <div
            role="status"
            className={
                'mb-4 flex items-center gap-3 rounded-lg border px-4 py-3 text-sm ' +
                (isSuccess
                    ? 'border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-200'
                    : 'border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200')
            }
        >
            {isSuccess ? (
                <CheckCircle2 className="size-4 shrink-0" />
            ) : (
                <XCircle className="size-4 shrink-0" />
            )}
            <p className="flex-1">{message.text}</p>
            <button
                type="button"
                onClick={() => setMessage(null)}
                aria-label="Fermer"
            >
                <X className="size-4" />
            </button>
        </div>
    );
}
