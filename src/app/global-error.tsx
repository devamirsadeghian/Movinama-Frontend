"use client";

interface GlobalErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
    console.error(error);

    return (
        <html lang="fa" dir="rtl">
        <body>
        <main className="flex min-h-screen flex-col items-center justify-center gap-4">
            <h2 className="text-xl font-bold">
                مشکلی پیش اومده! 🧐
            </h2>

            <button
                onClick={reset}
                className="rounded bg-blue-600 px-4 py-2 text-white"
            >
                دوباره تلاش کن 🤗
            </button>
        </main>
        </body>
        </html>
    );
}
