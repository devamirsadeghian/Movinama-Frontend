import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import VideoPlayer from "@/components/shared/VideoPlayer";

import type {
    FilmDetails,
    FilmDetailsResponse,
} from "@/features/movies/types/film.types";

interface WatchPageProps {
    params: Promise<{
        slug: string;
    }>;
}

// دریافت اطلاعات فیلم از API
async function getFilm(slug: string): Promise<FilmDetails | null> {
    const apiUrl = process.env.LARAVEL_API_URL;

    if (!apiUrl) {
        throw new Error("LARAVEL_API_URL is not configured.");
    }

    const response = await fetch(
        `${apiUrl.replace(/\/+$/, "")}/v1/movies/${encodeURIComponent(slug)}`,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            cache: "no-store",
        }
    );

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error("Failed to fetch film details.");
    }

    const result: FilmDetailsResponse = await response.json();

    return result.data;
}

// عنوان صفحه
export async function generateMetadata({
                                           params,
                                       }: WatchPageProps): Promise<Metadata> {
    const { slug } = await params;

    const film = await getFilm(slug);

    return {
        title: `PLAYER | ${film?.slug ?? "Film Not Found"}`,
    };
}

// صفحه پخش فیلم
export default async function WatchPage({ params }: WatchPageProps) {
    const { slug } = await params;

    const film = await getFilm(slug);

    if (!film) {
        notFound();
    }

    return (
        <main
            dir="rtl"
            className="relative min-h-screen overflow-hidden bg-[#090909] px-4 py-8 text-white sm:py-6"
        >
            {/* نور پس‌زمینه */}
            <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-red-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">

                {/* مسیر بازگشت */}
                <div className="mb-8 flex items-center justify-between">
                    <Link
                        href={`/films/${film.slug}`}
                        className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-gray-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-white"
                    >
                        <span className="transition group-hover:translate-x-1">
                            →
                        </span>

                        بازگشت به صفحه فیلم
                    </Link>
                </div>

                {/* اطلاعات فیلم */}
                <section className="mb-7">
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                        <span className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold">
                            تماشا
                        </span>

                        <span className="text-sm text-gray-500">
                            {film.release_year ?? "سال نامشخص"}
                        </span>

                        <span className="text-gray-700">•</span>

                        <span className="text-sm text-gray-400">
                            {film.director?.name ?? "نامشخص"}
                        </span>
                    </div>

                    <h1 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
                        {film.title_fa}
                    </h1>

                    <p className="mt-2 text-sm font-medium tracking-wide text-gray-500">
                        {film.title_en}
                    </p>
                </section>

                {/* پلیر */}
                <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515] p-3 shadow-[0_20px_80px_rgba(0,0,0,0.5)] sm:rounded-3xl">
                    {film.video_url ? (
                        <VideoPlayer
                            src={film.video_url}
                            poster={film.poster ?? ""}
                        />
                    ) : (
                        <div className="flex aspect-video items-center justify-center text-gray-400">
                            ویدئویی برای این فیلم ثبت نشده است.
                        </div>
                    )}
                </section>

            </div>
        </main>
    );
}
