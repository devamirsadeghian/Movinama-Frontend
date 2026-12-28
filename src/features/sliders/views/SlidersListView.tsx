
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
    useGetSlidersQuery,
    useDeleteSliderMutation,
} from "../api/slidersApi";

import type { Slider } from "../types/slider.types";
import { toast } from "react-toastify";

const PER_PAGE = 12;

function getErrorMessage(error: unknown): string {
    if (typeof error === "object" && error !== null && "data" in error) {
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

    return "دریافت اطلاعات اسلایدرها با خطا مواجه شد.";
}

function formatDate(date: string | null): string {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(parsedDate);
}

function LoadingRows() {
    return (
        <>
            {Array.from({ length: 6 }).map((_, index) => (
                <tr key={index} className="border-b border-white/5">
                    {Array.from({ length: 7 }).map((__, cellIndex) => (
                        <td key={cellIndex} className="px-5 py-5">
                            <div className="h-4 animate-pulse rounded bg-zinc-800" />
                        </td>
                    ))}
                </tr>
            ))}
        </>
    );
}

export default function SlidersListView() {
    const [page, setPage] = useState(1);
    const router = useRouter();

    const {
        data,
        error,
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useGetSlidersQuery({
        page,
        perPage: PER_PAGE,
    });

    const [deleteSlider, { isLoading: isDeleting }] =
        useDeleteSliderMutation();

    const [deletingSliderId, setDeletingSliderId] = useState<number | null>(null);

    const sliders = data?.data.sliders ?? [];
    const pagination = data?.data.pagination;

    const currentPage = pagination?.current_page ?? page;
    const lastPage = pagination?.last_page ?? 1;
    const totalSliders = pagination?.total ?? 0;

    async function handleDelete(slider: Slider) {
        const confirmed = window.confirm(
            `آیا از حذف اسلایدر «${slider.title}» مطمئن هستید؟`
        );

        if (!confirmed) return;

        try {
            setDeletingSliderId(slider.id);

            const response = await deleteSlider(slider.id).unwrap();

            toast.success(response.message);

            if (sliders.length === 1 && page > 1) {
                setPage((previous) => previous - 1);
            }
        } catch {
            toast.error("حذف اسلایدر با خطا مواجه شد.");
        } finally {
            setDeletingSliderId(null);
        }
    }

    function changePage(nextPage: number) {
        if (nextPage < 1 || nextPage > lastPage) return;

        setPage(nextPage);
    }

    return (
        <section dir="rtl" className="w-full space-y-6 text-white">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold">
                        مدیریت اسلایدرها
                    </h1>

                    <p className="mt-2 text-sm text-zinc-400">
                        مشاهده و مدیریت اسلایدرهای مووینما
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => refetch()}
                    disabled={isFetching}
                    className="rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm transition hover:border-red-500/50 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isFetching ? "در حال دریافت..." : "بروزرسانی اطلاعات"}
                </button>
            </div>

            {/* Statistics */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">
                <p className="text-sm text-zinc-400">
                    تعداد کل اسلایدرها
                </p>

                <div className="mt-3 flex items-end gap-2">
                    <span className="text-3xl font-bold text-white">
                        {totalSliders.toLocaleString("fa-IR")}
                    </span>

                    <span className="mb-1 text-sm text-zinc-500">
                        اسلایدر
                    </span>
                </div>
            </div>

            {/* Error */}
            {isError && (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5">
                    <p className="font-semibold text-red-400">
                        دریافت اطلاعات ناموفق بود
                    </p>

                    <p className="mt-2 text-sm text-zinc-300">
                        {getErrorMessage(error)}
                    </p>

                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium transition hover:bg-red-700"
                    >
                        تلاش مجدد
                    </button>
                </div>
            )}

            {/* Sliders Table */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">

                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <h2 className="font-bold">
                        فهرست اسلایدرها
                    </h2>

                    {isFetching && !isLoading && (
                        <span className="text-xs text-red-400">
                            در حال بروزرسانی...
                        </span>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1000px] text-right">
                        <thead className="bg-black/20 text-xs text-zinc-400">
                        <tr>
                            <th className="px-4 py-4 font-medium">
                                شناسه
                            </th>

                            <th className="px-5 py-4 font-medium">
                                تصویر
                            </th>

                            <th className="px-5 py-4 font-medium">
                                عنوان
                            </th>

                            <th className="px-5 py-4 font-medium">
                                فیلم مرتبط
                            </th>

                            <th className="px-5 py-4 font-medium">
                                ترتیب
                            </th>

                            <th className="px-5 py-4 font-medium">
                                وضعیت
                            </th>

                            <th className="px-5 py-4 font-medium">
                                تاریخ ثبت
                            </th>

                            <th className="px-5 py-4 font-medium">
                                عملیات
                            </th>
                        </tr>
                        </thead>

                        <tbody>
                        {isLoading ? (
                            <LoadingRows />
                        ) : !isError && sliders.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="px-5 py-12 text-center text-sm text-zinc-500"
                                >
                                    هنوز اسلایدری ثبت نشده است.
                                </td>
                            </tr>
                        ) : (
                            sliders.map((slider) => (
                                <tr
                                    key={slider.id}
                                    className="border-b border-white/5 transition last:border-0 hover:bg-white/[0.02]"
                                >
                                    <td className="px-4 py-4 text-zinc-400">
                                        {slider.id}
                                    </td>

                                    <td className="px-5 py-4">
                                        <img
                                            src={slider.image}
                                            alt={slider.title}
                                            className="h-14 w-24 rounded-lg object-cover"
                                        />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="font-semibold text-white">
                                            {slider.title}
                                        </div>

                                        <div className="mt-1 text-xs text-zinc-500">
                                            {slider.subtitle || "بدون زیرعنوان"}
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-zinc-300">
                                        {slider.movie_slug ? (
                                            <span dir="ltr">
                                                    {slider.movie_slug}
                                                </span>
                                        ) : (
                                            <span className="text-yellow-500">
                                                    فیلم حذف شده
                                                </span>
                                        )}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-zinc-300">
                                        {slider.position.toLocaleString("fa-IR")}
                                    </td>

                                    <td className="px-5 py-4">
                                        {slider.is_active ? (
                                            <span className="rounded-lg border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-xs text-green-400">
                                                    فعال
                                                </span>
                                        ) : (
                                            <span className="rounded-lg border border-red-500/20 bg-red-500/10 px-2.5 py-1 text-xs text-red-400">
                                                    غیرفعال
                                                </span>
                                        )}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-zinc-400">
                                        {formatDate(slider.created_at)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.push(
                                                        `/dashboard/slider/update?id=${slider.id}`
                                                    )
                                                }
                                                className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs text-blue-400 transition hover:bg-blue-500/20"
                                            >
                                                ویرایش
                                            </button>

                                            <button
                                                type="button"
                                                disabled={isDeleting}
                                                onClick={() => handleDelete(slider)}
                                                className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                                            >
                                                {deletingSliderId === slider.id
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

                {/* Pagination */}
                {!isLoading && !isError && pagination && (
                    <div className="space-y-4 border-t border-white/10 px-5 py-4">
                        <p className="text-center text-sm text-zinc-500">
                            نمایش صفحه {currentPage.toLocaleString("fa-IR")}
                            {" از "}
                            {lastPage.toLocaleString("fa-IR")}
                            {" — تعداد کل "}
                            {totalSliders.toLocaleString("fa-IR")}
                            {" اسلایدر"}
                        </p>

                        {lastPage > 1 && (
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                <button
                                    type="button"
                                    disabled={currentPage === 1 || isFetching}
                                    onClick={() => changePage(currentPage - 1)}
                                    className="rounded-lg bg-black/30 px-4 py-2 text-sm transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    قبلی
                                </button>

                                {Array.from(
                                    { length: lastPage },
                                    (_, index) => index + 1
                                ).map((pageNumber) => (
                                    <button
                                        key={pageNumber}
                                        type="button"
                                        disabled={isFetching}
                                        onClick={() => changePage(pageNumber)}
                                        className={`rounded-lg px-4 py-2 text-sm transition ${
                                            currentPage === pageNumber
                                                ? "bg-red-600 text-white"
                                                : "bg-black/30 hover:bg-red-600"
                                        }`}
                                    >
                                        {pageNumber.toLocaleString("fa-IR")}
                                    </button>
                                ))}

                                <button
                                    type="button"
                                    disabled={currentPage === lastPage || isFetching}
                                    onClick={() => changePage(currentPage + 1)}
                                    className="rounded-lg bg-black/30 px-4 py-2 text-sm transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    بعدی
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
