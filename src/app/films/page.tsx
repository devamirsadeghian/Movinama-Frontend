import { Suspense } from "react";
import type { Metadata } from "next";

import FilmGrid from "@/components/shared/FilmGrid";
import Pagination from "@/components/shared/Pagination";

import type { FilmsResponse } from "@/features/movies/types/film.types";

export const metadata: Metadata = {
    title: "Films",
};

interface FilmsPageProps {
    searchParams: Promise<{
        page?: string;
    }>;
}

async function getFilms(page: number): Promise<FilmsResponse> {
    const apiUrl = process.env.LARAVEL_API_URL;

    if (!apiUrl) {
        throw new Error("LARAVEL_API_URL is not configured.");
    }

    const response = await fetch(
        `${apiUrl.replace(/\/+$/, "")}/v1/movies?page=${page}`,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch films.");
    }

    return response.json();
}

async function FilmsContent({
                                searchParams,
                            }: FilmsPageProps) {
    const params = await searchParams;

    const requestedPage = Number(params.page) || 1;
    const page = Math.max(1, Math.floor(requestedPage));

    const filmsData = await getFilms(page);

    const films = filmsData.data;
    const pagination = filmsData.meta;

    return (
        <main className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6">
            <div className="mx-auto max-w-6xl">

                <div className="mb-10">
                    <h1 className="border-r-4 border-red-600 pr-3 text-2xl font-bold sm:text-3xl">
                        لیست فیلم‌ها
                    </h1>

                    <p className="mt-3 text-sm text-gray-400">
                        مجموعه‌ای از بهترین فیلم‌ها را مشاهده کنید.
                    </p>
                </div>

                <div className="mb-6 flex items-center justify-between">
                    <p className="text-sm text-gray-400">
                        همه فیلم‌ها
                    </p>

                    <span className="rounded-lg border border-white/10 bg-[#151515] px-3 py-2 text-xs text-gray-300">
                        {pagination.total} فیلم
                    </span>
                </div>

                <FilmGrid films={films} />

                <Pagination
                    currentPage={pagination.current_page}
                    totalPages={pagination.last_page}
                />

                {pagination.total > 0 && (
                    <p className="mt-5 text-center text-xs text-gray-500">
                        نمایش {pagination.from} تا {pagination.to} از{" "}
                        {pagination.total} فیلم
                    </p>
                )}

            </div>
        </main>
    );
}

export default function FilmsPage({
                                      searchParams,
                                  }: FilmsPageProps) {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6">
                    <div className="mx-auto max-w-6xl">
                        <p className="text-center text-gray-400">
                            در حال دریافت فیلم‌ها...
                        </p>
                    </div>
                </main>
            }
        >
            <FilmsContent searchParams={searchParams} />
        </Suspense>
    );
}
