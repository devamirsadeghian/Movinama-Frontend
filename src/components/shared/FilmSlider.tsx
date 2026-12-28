"use client";

import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

import { Card } from "@mui/material";

import type { HomeMovie } from "@/features/home/types/home.types";

type FilmSliderProps = {
    films: HomeMovie[];
};

const FilmSlider = ({ films }: FilmSliderProps) => {
    if (films.length === 0) {
        return (
            <section className="my-10 w-full px-4 text-center text-gray-400">
                فیلمی برای نمایش وجود ندارد.
            </section>
        );
    }

    return (
        <section className="my-10 w-full">
            <Swiper
                modules={[FreeMode]}
                freeMode
                slidesPerView={8}
                spaceBetween={20}
                dir="rtl"
                breakpoints={{
                    320: { slidesPerView: 2, spaceBetween: 12 },
                    480: { slidesPerView: 3, spaceBetween: 12 },
                    640: { slidesPerView: 4, spaceBetween: 16 },
                    768: { slidesPerView: 5, spaceBetween: 16 },
                    1024: { slidesPerView: 6, spaceBetween: 20 },
                    1280: { slidesPerView: 8, spaceBetween: 20 },
                }}
            >
                {films.map((film) => (
                    <SwiperSlide key={film.id}>
                        <Link
                            href={`/films/${film.slug}`}
                            className="block"
                        >
                            <Card className="h-full overflow-hidden rounded-xl border-0 shadow-md transition-transform duration-300 hover:-translate-y-1">
                                {film.poster ? (
                                    <img
                                        src={film.poster}
                                        alt={film.title_fa}
                                        className="aspect-[2/3] w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex aspect-[2/3] w-full items-center justify-center bg-gray-800 text-sm text-gray-400">
                                        بدون پوستر
                                    </div>
                                )}
                            </Card>

                            <p className="mt-2 text-center text-sm text-white">
                                {film.title_fa}
                            </p>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default FilmSlider;
