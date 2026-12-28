"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
    useDeleteGenreMutation,
    useGetGenresQuery,
} from "@/features/genres/api/genresApi";

import GenresPagination from "@/features/genres/components/GenresPagination";
import type { Genre } from "@/features/genres/types/genre.types";
import GenreMoviesModal from "@/features/genres/components/GenreMoviesModal";

const PER_PAGE = 12;

function getErrorMessage(error: unknown): string {
    if (
        typeof error === "object" &&
        error !== null &&
        "data" in error
    ) {
        const data = error.data;

        if (
            typeof data === "object" &&
            data !== null &&
            "message" in data &&
            typeof data.message === "string"
        ) {
            return data.message;
        }
    }

    return "دریافت اطلاعات ژانرها ناموفق بود.";
}

function formatDate(date: string): string {
    if (!date) return "—";

    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "short",
        day: "numeric",
    }).format(new Date(date));
}

function LoadingRows() {
    return (
        <>
            {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index} className="border-b border-zinc-800">
                    {Array.from({ length: 6 }).map((_, cellIndex) => (
                        <td key={cellIndex} className="px-4 py-5">
                            <div className="h-4 animate-pulse rounded bg-zinc-800" />
                        </td>
                    ))}
                </tr>
            ))}
        </>
    );
}

function GenreStatus({ isActive }: { isActive: boolean }) {
    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                isActive
                    ? "bg-green-500/10 text-green-400"
                    : "bg-zinc-700/50 text-zinc-400"
            }`}
        >
            {isActive ? "فعال" : "غیرفعال"}
        </span>
    );
}

function GenreIdentity({ genre }: { genre: Genre }) {
    return (
        <div className="min-w-0">
            <p className="truncate font-semibold text-white">
                {genre.name_fa}
            </p>

            <p className="mt-1 truncate text-xs text-zinc-500" dir="ltr">
                {genre.name_en || "بدون نام انگلیسی"}
            </p>
        </div>
    );
}

export default function GenresListView() {
    const router = useRouter();

    const [currentPage, setCurrentPage] = useState(1);
    const [deletingGenreId, setDeletingGenreId] = useState<number | null>(
        null
    );
    const [message, setMessage] = useState("");

    const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);

    const {
        data,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useGetGenresQuery({
        page: currentPage,
        perPage: PER_PAGE,
    });

    const [deleteGenre, { isLoading: isDeleting }] =
        useDeleteGenreMutation();

    const genres = data?.genres ?? [];
    const pagination = data?.pagination;

    async function handleDeleteGenre(id: number) {
        const confirmed = window.confirm(
            "آیا مطمئن هستید که می‌خواهید این ژانر را حذف کنید؟"
        );

        if (!confirmed) return;

        setMessage("");
        setDeletingGenreId(id);

        try {
            await deleteGenre(id).unwrap();

            // اگر آخرین مورد صفحه حذف شده باشد، به صفحه قبل برگرد.
            if (genres.length === 1 && currentPage > 1) {
                setCurrentPage((page) => page - 1);
            }
        } catch {
            setMessage("حذف ژانر انجام نشد. دوباره تلاش کنید.");
        } finally {
            setDeletingGenreId(null);
        }
    }

    function handleEditGenre(id: number) {
        router.push(`/dashboard/genre/update?id=${id}`);
    }

    if (isLoading) {
        return (
            <section className="space-y-5" dir="rtl">
                <h2 className="text-xl font-bold text-white">
                    فهرست ژانرها
                </h2>

                <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/70">
                    <table className="w-full min-w-[850px] text-right">
                        <tbody>
                        <LoadingRows />
                        </tbody>
                    </table>
                </div>
            </section>
        );
    }

    if (isError) {
        return (
            <section className="space-y-4" dir="rtl">
                <h2 className="text-xl font-bold text-white">
                    فهرست ژانرها
                </h2>

                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                    {getErrorMessage(error)}
                </div>

                <button
                    type="button"
                    onClick={() => refetch()}
                    className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
                >
                    تلاش مجدد
                </button>
            </section>
        );
    }

    return (
        <section className="w-full space-y-6" dir="rtl">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-white">
                        فهرست ژانرها
                    </h2>

                    <p className="mt-2 text-sm text-zinc-400">
                        مدیریت ژانرهای ثبت‌شده در سایت
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    {isFetching && (
                        <span className="text-xs text-zinc-500">
                            در حال به‌روزرسانی...
                        </span>
                    )}

                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="rounded-xl border border-zinc-700 px-4 py-2.5 text-sm text-zinc-300 transition hover:bg-zinc-800"
                    >
                        بروزرسانی
                    </button>
                </div>
            </div>

            {message && (
                <div
                    role="alert"
                    className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                >
                    {message}
                </div>
            )}

            <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/70">
                <table className="w-full min-w-[950px] text-right">
                    <thead>
                    <tr className="border-b border-zinc-800 bg-zinc-950/60 text-xs text-zinc-400">
                        <th className="px-4 py-4 font-medium">
                            شناسه
                        </th>

                        <th className="px-4 py-4 font-medium">
                            ژانر
                        </th>

                        <th className="px-4 py-4 font-medium">
                            Slug
                        </th>

                        <th className="px-4 py-4 font-medium">
                            وضعیت
                        </th>

                        <th className="px-4 py-4 font-medium">
                            ترتیب نمایش
                        </th>

                        <th className="px-4 py-4 font-medium">
                            عملیات
                        </th>
                    </tr>
                    </thead>

                    <tbody>
                    {genres.length === 0 ? (
                        <tr>
                            <td
                                colSpan={6}
                                className="px-4 py-12 text-center text-sm text-zinc-500"
                            >
                                هنوز ژانری ثبت نشده است.
                            </td>
                        </tr>
                    ) : (
                        genres.map((genre) => (
                            <tr
                                key={genre.id}
                                className="border-b border-zinc-800/80 transition hover:bg-zinc-800/30"
                            >
                                <td className="px-4 py-4 text-zinc-400">
                                    {genre.id}
                                </td>

                                <td className="px-4 py-4">
                                    <GenreIdentity genre={genre} />
                                </td>

                                <td className="px-4 py-4">
                                        <span
                                            className="text-sm text-zinc-400"
                                            dir="ltr"
                                        >
                                            {genre.slug}
                                        </span>
                                </td>

                                <td className="px-4 py-4">
                                    <GenreStatus
                                        isActive={genre.is_active}
                                    />
                                </td>

                                <td className="px-4 py-4 text-sm text-zinc-300">
                                    {genre.sort_order}
                                </td>

                                <td className="px-4 py-4">
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedGenre(genre)}
                                            className="rounded-lg border border-purple-500/30 px-3 py-2 text-xs text-purple-400 transition hover:bg-purple-500/10"
                                        >
                                            فیلم‌ها
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleEditGenre(genre.id)
                                            }
                                            className="rounded-lg border border-blue-500/30 px-3 py-2 text-xs text-blue-400 transition hover:bg-blue-500/10"
                                        >
                                            ویرایش
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDeleteGenre(genre.id)
                                            }
                                            disabled={
                                                isDeleting &&
                                                deletingGenreId === genre.id
                                            }
                                            className="rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {deletingGenreId === genre.id
                                                ? "در حال حذف..."
                                                : "حذف"}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-zinc-500">
                    {pagination
                        ? `تعداد کل ژانرها: ${pagination.total}`
                        : ""}
                </p>

                <GenresPagination
                    currentPage={pagination?.current_page ?? currentPage}
                    totalPages={pagination?.last_page ?? 1}
                    onPageChange={setCurrentPage}
                />
            </div>

            {selectedGenre && (
                <GenreMoviesModal
                    slug={selectedGenre.slug}
                    genreName={selectedGenre.name_fa}
                    onClose={() => setSelectedGenre(null)}
                />
            )}

        </section>
    );
}
