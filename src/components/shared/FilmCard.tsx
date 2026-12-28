"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type { Film } from "@/features/movies/types/film.types";
import { useWatchlist } from "@/features/watchlist/hooks/useWatchlist";
import type { WatchlistMovie } from "@/features/watchlist/types/watchlist.types";

interface FilmCardProps {
    film: Film;
}

export default function FilmCard({ film }: FilmCardProps) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const watchlistMovie: WatchlistMovie = {
        id: film.id,
        title_fa: film.title_fa,
        title_en: film.title_en,
        slug: film.slug,
        poster: film.poster,
        release_year: film.release_year,
        duration: film.duration,
        imdb_rating: film.imdb_rating,
    };

    const {
        isInWatchlist,
        addMovie,
        removeMovie,
        isReady,
        isLoading,
    } = useWatchlist({
        movie: watchlistMovie,
    });

    const handleWatchlist = async () => {
        if (!isMounted || !isReady || isLoading) return;

        try {
            if (isInWatchlist) {
                await removeMovie();
            } else {
                await addMovie();
            }
        } catch (error) {
            console.error("Watchlist error:", error);
        }
    };

    // تا قبل از Hydration وضعیت فیلم را در لیست قرار نمی‌دهیم.
    const showInWatchlist = isMounted && isInWatchlist;

    return (
        <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#151515] transition duration-300 hover:-translate-y-1 hover:border-red-600/50 hover:bg-[#1c1c1c]">

            {/* دکمه لیست تماشا */}
            <button
                type="button"
                onClick={handleWatchlist}
                disabled={!isMounted || !isReady || isLoading}
                title={
                    showInWatchlist
                        ? "حذف از لیست تماشا"
                        : "افزودن به لیست تماشا"
                }
                aria-label={
                    showInWatchlist
                        ? "حذف از لیست تماشا"
                        : "افزودن به لیست تماشا"
                }
                className={`absolute right-3 top-3 z-10 rounded-lg px-3 py-2 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    showInWatchlist
                        ? "bg-red-600 text-white hover:bg-red-700"
                        : "bg-black/70 text-white hover:bg-red-600"
                }`}
            >
                {isLoading
                    ? "..."
                    : showInWatchlist
                        ? "حذف از لیست"
                        : "افزودن به لیست تماشا"}
            </button>

            {/* لینک مشاهده فیلم */}
            <Link
                href={`/films/${film.slug}`}
                className="block"
            >
                {/* تصویر فیلم */}
                <div className="relative aspect-[2/3] overflow-hidden bg-white/5">
                    {film.poster ? (
                        <Image
                            src={film.poster}
                            alt={film.title_fa}
                            fill
                            unoptimized
                            sizes="100vw"
                            className="object-cover"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-sm text-gray-500">
                            بدون تصویر
                        </div>
                    )}

                    <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/20" />
                </div>

                {/* اطلاعات فیلم */}
                <div className="p-3 sm:p-4">
                    <h2 className="truncate text-sm font-bold text-white transition group-hover:text-red-500 sm:text-base">
                        {film.title_fa}
                    </h2>

                    <p className="mt-2 truncate text-xs text-gray-400">
                        {film.title_en}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-xs text-gray-500">
                            {film.release_year ?? "نامشخص"}
                        </span>

                        <span className="text-xs font-medium text-red-500 transition group-hover:text-red-400">
                            مشاهده فیلم ←
                        </span>
                    </div>
                </div>
            </Link>
        </article>
    );
}
