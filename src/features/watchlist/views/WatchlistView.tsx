"use client";

import Link from "next/link";

import FilmGrid from "@/components/shared/FilmGrid";
import { useAppSelector } from "@/store/hooks";

import {
    selectWatchlistMovies,
    selectIsWatchlistHydrated,
    selectWatchlistOwner,
} from "../store/watchlistSelectors";

export default function WatchlistView() {
    const movies = useAppSelector(selectWatchlistMovies);
    const isHydrated = useAppSelector(selectIsWatchlistHydrated);
    const owner = useAppSelector(selectWatchlistOwner);

    if (!isHydrated || owner === null) {
        return (
            <section
                dir="rtl"
                className="min-h-[60vh] px-4 py-16 text-center text-white"
            >
                <p className="text-gray-400">
                    در حال دریافت لیست تماشا...
                </p>
            </section>
        );
    }

    return (
        <main
            dir="rtl"
            className="min-h-[70vh] bg-[#090909] px-4 py-12 text-white sm:px-8"
        >
            <div className="mx-auto max-w-7xl">

                {/* عنوان صفحه */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold sm:text-3xl">
                        لیست تماشای من
                    </h1>

                    <p className="mt-3 text-sm text-gray-400">
                        فیلم‌هایی که برای تماشا ذخیره کرده‌اید.
                    </p>

                    <p className="mt-2 text-sm text-red-500">
                        {movies.length} فیلم در لیست شما
                    </p>
                </div>

                {/* لیست فیلم‌ها */}
                {movies.length > 0 ? (
                    <FilmGrid films={movies} />
                ) : (
                    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#151515] px-4 text-center">

                        <h2 className="text-xl font-bold">
                            لیست تماشای شما خالی است!
                        </h2>

                        <p className="mt-3 text-sm text-gray-400">
                            هنوز فیلمی به لیست تماشای خود اضافه نکرده‌اید.
                        </p>

                        <Link
                            href="/films"
                            className="mt-6 rounded-xl bg-red-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-red-700"
                        >
                            مشاهده فیلم‌ها
                        </Link>

                    </div>
                )}
            </div>
        </main>
    );
}
