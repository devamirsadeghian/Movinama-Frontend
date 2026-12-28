"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { ReactTyped } from "react-typed";
import Link from "next/link";

import {
    Autoplay,
    Navigation,
    Pagination,
    EffectFade,
} from "swiper/modules";

import type { SwiperOptions } from "swiper/types";
import type { Swiper as SwiperType } from "swiper";

import type { HomeSlider } from "@/features/home/types/home.types";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

type SwiperSliderProps = {
    slides: HomeSlider[];
};

const swiperOptions: SwiperOptions = {
    modules: [Autoplay, Navigation, Pagination, EffectFade],
    effect: "fade",
    fadeEffect: {
        crossFade: true,
    },
    slidesPerView: 1,
    loop: true,
    speed: 1000,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    navigation: true,
    pagination: {
        clickable: true,
    },
};

const SwiperSliderContent = ({ slides }: SwiperSliderProps) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const handleSlideChange = (swiper: SwiperType) => {
        setActiveIndex(swiper.realIndex);
    };

    if (slides.length === 0) {
        return null;
    }

    return (
        <section className="relative h-[80vh] min-h-[360px] max-h-[800px] w-full overflow-hidden">
            <Swiper
                {...swiperOptions}
                className="h-full w-full"
                dir="rtl"
                onSlideChange={handleSlideChange}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={slide.id}>
                        <div
                            className="relative flex h-full w-full items-center bg-no-repeat bg-left"
                            style={{
                                backgroundImage: `url(${slide.image})`,
                                backgroundSize: "200% 100%",
                            }}
                        >
                            {activeIndex === index && (
                                <div className="absolute inset-0 z-10 flex items-center">
                                    <div className="mx-auto w-full max-w-7xl translate-y-2 px-3 sm:translate-y-24">
                                        <div className="max-w-2xl text-white">
                                            <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white md:text-5xl">
                                                {slide.title}
                                            </h2>

                                            {slide.subtitle && (
                                                <div className="mb-7 max-w-xl text-sm leading-8 text-gray-200 md:text-lg">
                                                    <ReactTyped
                                                        key={activeIndex}
                                                        strings={[slide.subtitle]}
                                                        typeSpeed={25}
                                                        backSpeed={30}
                                                        backDelay={1000}
                                                        showCursor={false}
                                                        loop={false}
                                                    />
                                                </div>
                                            )}

                                            {slide.movie_slug && (
                                                <Link
                                                    href={`/films/${slide.movie_slug}`}
                                                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition duration-300 hover:-translate-y-1 hover:bg-red-700 md:text-base"
                                                >
                                                    <span className="font-extralight">
                                                        نمایش فیلم
                                                    </span>

                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        viewBox="0 0 24 24"
                                                        fill="currentColor"
                                                        className="h-5 w-5"
                                                    >
                                                        <path d="M8 5.14v13.72a.75.75 0 0 0 1.15.64l10.3-6.86a.75.75 0 0 0 0-1.28L9.15 4.5A.75.75 0 0 0 8 5.14Z" />
                                                    </svg>
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default SwiperSliderContent;
