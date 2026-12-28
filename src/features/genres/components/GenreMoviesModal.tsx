"use client";

import { useState } from "react";

import { useGetGenreMoviesQuery } from "@/features/genres/api/genresApi";

type Props = {
    slug: string;
    genreName: string;
    onClose: () => void;
};

export default function GenreMoviesModal({
                                             slug,
                                             genreName,
                                             onClose,
                                         }: Props) {
    const [page, setPage] = useState(1);

    const {
        data,
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useGetGenreMoviesQuery({
        slug,
        page,
        perPage: 12,
    });

    const movies = data?.movies ?? [];
    const pagination = data?.pagination;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4"
            dir="rtl"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="my-auto w-full max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl md:p-7">

                {/* Header */}
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold text-white">
                            فیلم‌های ژانر {genreName}
                        </h2>

                        <p className="mt-2 text-sm text-zinc-500" dir="ltr">
                            {slug}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن"
                        className="text-2xl text-zinc-500 transition hover:text-white"
                    >
                        ×
                    </button>
                </div>

                {/* Loading */}
                {isLoading ? (
                    <p className="py-12 text-center text-sm text-zinc-400">
                        در حال دریافت فیلم‌ها...
                    </p>
                ) : isError ? (
                    <div className="space-y-4 py-8 text-center">
                        <p className="text-sm text-red-400">
                            دریافت فیلم‌های این ژانر ناموفق بود.
                        </p>

                        <button
                            type="button"
                            onClick={() => refetch()}
                            className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                        >
                            تلاش مجدد
                        </button>
                    </div>
                ) : movies.length === 0 ? (
                    <p className="py-12 text-center text-sm text-zinc-500">
                        هنوز فیلمی برای این ژانر ثبت نشده است.
                    </p>
                ) : (
                    <>
                        {/* Movies */}
                        <div className="space-y-3">
                            {movies.map((movie) => (
                                <div
                                    key={movie.id}
                                    className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/70 p-4"
                                >
                                    {/* Poster */}
                                    <div className="h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-800">
                                        {movie.poster ? (
                                            <img
                                                src={movie.poster}
                                                alt={movie.title_fa}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-xs text-zinc-500">
                                                بدون پوستر
                                            </div>
                                        )}
                                    </div>

                                    {/* Movie Info */}
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-medium text-white">
                                            {movie.title_fa}
                                        </p>

                                        <p
                                            className="mt-1 truncate text-sm text-zinc-400"
                                            dir="ltr"
                                        >
                                            {movie.title_en}
                                        </p>

                                        <p
                                            className="mt-1 truncate text-xs text-zinc-500"
                                            dir="ltr"
                                        >
                                            {movie.slug}
                                        </p>

                                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                                            <span>
                                                {movie.release_year}
                                            </span>

                                            <span>
                                                {movie.duration} دقیقه
                                            </span>

                                            <span className="text-yellow-500">
                                                IMDb {movie.imdb_rating}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        {pagination && pagination.last_page > 1 && (
                            <div className="mt-6 flex items-center justify-between gap-3">
                                <button
                                    type="button"
                                    disabled={page <= 1 || isFetching}
                                    onClick={() =>
                                        setPage((current) => current - 1)
                                    }
                                    className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 disabled:opacity-40"
                                >
                                    قبلی
                                </button>

                                <span className="text-sm text-zinc-400">
                                    صفحه {pagination.current_page} از{" "}
                                    {pagination.last_page}
                                </span>

                                <button
                                    type="button"
                                    disabled={
                                        page >= pagination.last_page ||
                                        isFetching
                                    }
                                    onClick={() =>
                                        setPage((current) => current + 1)
                                    }
                                    className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 disabled:opacity-40"
                                >
                                    بعدی
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
