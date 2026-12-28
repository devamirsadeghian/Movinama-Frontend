"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    useDeleteMovieMutation,
    useGetMoviesQuery,
} from "../api/moviesApi";
import type { MovieStatus } from "../types/movie.types";

export default function MoviesListView() {
    const router = useRouter();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<MovieStatus | "">("");
    const [page, setPage] = useState(1);

    const {
        data,
        isFetching,
        isError,
    } = useGetMoviesQuery({
        search: search || undefined,
        status: status || undefined,
        page,
    });

    const [deleteMovie, { isLoading: isDeleting }] =
        useDeleteMovieMutation();

    const movies = data?.data.movies ?? [];
    const pagination = data?.data.pagination;

    async function handleDelete(id: number) {
        const confirmed = window.confirm(
            "آیا از حذف این فیلم اطمینان داری؟"
        );

        if (!confirmed) return;

        try {
            await deleteMovie(id).unwrap();
        } catch {
            window.alert("حذف فیلم با خطا مواجه شد.");
        }
    }

    function getStatusLabel(movieStatus: MovieStatus) {
        switch (movieStatus) {
            case "published":
                return "منتشر شده";
            case "draft":
                return "پیش‌نویس";
            case "archived":
                return "بایگانی شده";
        }
    }

    function getStatusClass(movieStatus: MovieStatus) {
        switch (movieStatus) {
            case "published":
                return "bg-green-500/10 text-green-400";
            case "draft":
                return "bg-yellow-500/10 text-yellow-400";
            case "archived":
                return "bg-zinc-500/10 text-zinc-400";
        }
    }

    return (
        <section dir="rtl" className="w-full space-y-6 text-white">
            {/* عنوان صفحه */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">
                        مدیریت فیلم‌ها
                    </h1>

                    <p className="mt-2 text-sm text-zinc-400">
                        مشاهده، جست‌وجو و مدیریت فیلم‌های مووینما
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => router.push("/dashboard/movie/create")}
                    className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                    افزودن فیلم
                </button>
            </div>

            {/* جست‌وجو و فیلتر */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">
                <div className="mb-4">
                    <h2 className="font-bold">
                        جست‌وجو و فیلتر
                    </h2>
                    <p className="mt-2 text-xs text-zinc-500">
                        فیلم موردنظر را جست‌وجو یا بر اساس وضعیت فیلتر کن.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                        type="text"
                        value={search}
                        onChange={(event) => {
                            setSearch(event.target.value);
                            setPage(1);
                        }}
                        placeholder="جست‌وجوی نام فیلم..."
                        className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-red-500"
                    />

                    <select
                        value={status}
                        onChange={(event) => {
                            setStatus(event.target.value as MovieStatus | "");
                            setPage(1);
                        }}
                        className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-red-500"
                    >
                        <option value="">همه وضعیت‌ها</option>
                        <option value="draft">پیش‌نویس</option>
                        <option value="published">منتشر شده</option>
                        <option value="archived">بایگانی شده</option>
                    </select>
                </div>
            </div>

            {/* جدول فیلم‌ها */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
                    <h2 className="font-bold">
                        فهرست فیلم‌ها
                    </h2>

                    {isFetching && (
                        <p className="text-xs text-zinc-400">
                            در حال دریافت اطلاعات...
                        </p>
                    )}
                </div>

                {isError ? (
                    <div className="p-8 text-center text-sm text-red-400">
                        دریافت اطلاعات فیلم‌ها با خطا مواجه شد.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[750px] text-right text-sm">
                            <thead className="bg-black/30 text-zinc-400">
                            <tr>
                                <th className="px-4 py-4 font-medium">
                                    شناسه
                                </th>
                                <th className="px-4 py-4 font-medium">
                                    نام فیلم
                                </th>
                                <th className="px-4 py-4 font-medium">
                                    سال انتشار
                                </th>
                                <th className="px-4 py-4 font-medium">
                                    وضعیت
                                </th>
                                <th className="px-4 py-4 font-medium">
                                    امتیاز IMDb
                                </th>
                                <th className="px-4 py-4 font-medium">
                                    عملیات
                                </th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-white/10">
                            {movies.map((movie) => (
                                <tr
                                    key={movie.id}
                                    className="transition hover:bg-white/[0.03]"
                                >
                                    <td className="px-4 py-4 text-zinc-400">
                                        {movie.id}
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="font-medium text-white">
                                            {movie.title_fa}
                                        </div>
                                        <div className="mt-1 text-xs text-zinc-500">
                                            {movie.title_en}
                                        </div>
                                    </td>

                                    <td className="px-4 py-4 text-zinc-300">
                                        {movie.release_year ?? "-"}
                                    </td>

                                    <td className="px-4 py-4">
                                            <span
                                                className={`rounded-lg px-3 py-1.5 text-xs ${getStatusClass(movie.status)}`}
                                            >
                                                {getStatusLabel(movie.status)}
                                            </span>
                                    </td>

                                    <td className="px-4 py-4 text-zinc-300">
                                        {movie.imdb?.rating ?? "-"}
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.push(
                                                        `/dashboard/movie/update?id=${movie.id}`
                                                    )
                                                }
                                                className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs text-blue-400 transition hover:bg-blue-500/20"
                                            >
                                                ویرایش
                                            </button>
                                            <button
                                                type="button"
                                                disabled={isDeleting}
                                                onClick={() =>
                                                    handleDelete(movie.id)
                                                }
                                                className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                حذف
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {movies.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="p-10 text-center text-sm text-zinc-500"
                                    >
                                        فیلمی پیدا نشد.
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* صفحه‌بندی */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-zinc-900 p-5">
                <p className="text-sm text-zinc-400">
                    تعداد کل فیلم‌ها:{" "}
                    <span className="font-semibold text-white">
                        {pagination?.total ?? 0}
                    </span>
                </p>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        disabled={!pagination || page <= 1 || isFetching}
                        onClick={() => setPage((current) => current - 1)}
                        className="rounded-xl border border-white/10 px-4 py-2 text-sm transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        قبلی
                    </button>

                    <span className="text-sm text-zinc-400">
                        صفحه{" "}
                        <span className="font-semibold text-white">
                            {pagination?.current_page ?? 1}
                        </span>
                        {" "}از{" "}
                        <span className="font-semibold text-white">
                            {pagination?.last_page ?? 1}
                        </span>
                    </span>

                    <button
                        type="button"
                        disabled={
                            !pagination ||
                            page >= pagination.last_page ||
                            isFetching
                        }
                        onClick={() => setPage((current) => current + 1)}
                        className="rounded-xl border border-white/10 px-4 py-2 text-sm transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        بعدی
                    </button>
                </div>
            </div>
        </section>
    );
}