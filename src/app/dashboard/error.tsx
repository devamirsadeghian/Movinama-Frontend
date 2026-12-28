"use client";

import { useEffect } from "react";

export default function DashboardError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {

    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
            <h2 className="mb-3 text-2xl font-bold text-red-500">
                مشکلی پیش آمده است!
            </h2>

            <p className="mb-6 text-sm text-gray-400">
                در بارگذاری داشبورد خطایی رخ داده است.
            </p>

            <button
                onClick={() => reset()}
                className="rounded-lg bg-red-600 px-5 py-2 text-sm transition hover:bg-red-700"
            >
                تلاش مجدد
            </button>
        </div>
    );
}