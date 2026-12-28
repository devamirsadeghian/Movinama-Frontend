"use client";

import { useEffect } from "react";

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
            <h2 className="text-xl font-bold text-gray-900">
                مشکلی پیش اومده! 🧐
            </h2>

            <button
                onClick={reset}
                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                دوباره تلاش کن 🤗
            </button>
        </main>
    );
}
