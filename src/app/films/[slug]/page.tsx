import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import Comment from "@/components/shared/Comment";

import type {
    FilmDetails,
    FilmDetailsResponse,
} from "@/features/movies/types/film.types";

interface FilmPageProps {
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

// عنوان داینامیک صفحه
export async function generateMetadata({
                                           params,
                                       }: FilmPageProps): Promise<Metadata> {
    const { slug } = await params;
    const film = await getFilm(slug);

    return {
        title: film ? film.title_fa : "Film Not Found",
    };
}

export default async function FilmPage({ params }: FilmPageProps) {
    const { slug } = await params;

    const film = await getFilm(slug);

    if (!film) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#111] px-4 py-12 text-white">
            <div className="mx-auto max-w-6xl">

                <div className="mb-8">
                    <Link
                        href={`/films`}
                        className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-gray-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-white"
                    >
                        <span className="transition group-hover:translate-x-1">
                            →
                        </span>

                        بازگشت به صفحه فیلم
                    </Link>

                </div>

                {/* تصویر فیلم */}
                <div className="flex justify-center">
                    <div className="relative w-full max-w-70 overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
                        {film.poster && (
                            <Image
                                src={film.poster}
                                alt={film.title_fa}
                                width={560}
                                height={840}
                                preload
                                unoptimized
                                className="h-auto w-full object-cover"
                            />
                        )}
                    </div>
                </div>

                {/* عنوان فیلم */}
                <div className="mt-8 text-center">
                    <h1 className="text-3xl font-bold sm:text-4xl">
                        {film.title_fa}
                    </h1>

                    <p className="mt-2 text-sm text-gray-400">
                        {film.title_en} · {film.release_year ?? "سال نامشخص"}
                    </p>
                </div>

                {/* امتیاز فیلم */}
                {film.imdb_rating && (
                    <div className="mt-5 flex justify-center">
                        <div
                            className="inline-flex items-center gap-3 rounded-xl border px-5 py-3"
                            style={{
                                color: "#FACC15",
                                backgroundColor: "#3a3101",
                                borderColor: "#FACC15",
                            }}
                        >
                            <span className="text-2xl">★</span>

                            <div className="text-right">
                                <div className="flex flex-row gap-2">
                                    <span className="text-xl font-extrabold">
                                        {film.imdb_rating}
                                    </span>

                                    <span className="text-sm text-gray-400">
                                        / 10
                                    </span>
                                </div>

                                <span className="text-xs text-gray-400">
                                    امتیاز فیلم
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                {/* مدت زمان */}
                {film.duration !== null && (
                    <p className="mt-4 text-center text-sm text-gray-400">
                        مدت زمان: {film.duration} دقیقه
                    </p>
                )}

                {/* دکمه تماشای فیلم */}
                <div className="mt-6 flex justify-center">
                    <Link
                        href={`/films/${film.slug}/player`}
                        className="inline-flex items-center gap-3 rounded-full bg-red-600 px-8 py-3 font-bold text-white shadow-lg shadow-red-600/20 transition duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-red-600/30"
                    >
                        <span className="text-lg">▶</span>
                        تماشای فیلم
                    </Link>
                </div>

                {/* توضیحات */}
                <section className="mt-12">
                    <h2 className="mb-4 border-r-4 border-red-600 pr-3 text-xl font-bold">
                        درباره فیلم
                    </h2>

                    <p className="text-justify text-sm leading-9 text-gray-300 sm:text-base">
                        {film.description || "توضیحاتی برای این فیلم ثبت نشده است."}
                    </p>
                </section>

                {/* عوامل فیلم */}
                <section className="mt-10">
                    <h2 className="mb-4 border-r-4 border-red-600 pr-3 text-xl font-bold">
                        عوامل فیلم
                    </h2>

                    <div className="space-y-4 text-sm sm:text-base">

                        {/* کارگردان */}
                        <div className="flex gap-2">
                            <span className="text-gray-400">
                                کارگردان:
                            </span>

                            <span>
                                {film.director?.name || "نامشخص"}
                            </span>
                        </div>

                        {/* بازیگران */}
                        <div>
                            <p className="mb-3 text-gray-400">
                                بازیگران:
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {film.actors.length > 0 ? (
                                    film.actors.map((actor) => (
                                        <span
                                            key={actor.id}
                                            className="rounded-lg bg-white/10 px-4 py-2"
                                        >
                                            {actor.name}
                                        </span>
                                    ))
                                ) : (
                                    <span className="text-gray-500">
                                        بازیگری ثبت نشده است.
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* نظرات */}
                <Comment movieId={film.id} />

            </div>
        </main>
    );
}
