"use client";

import dynamic from "next/dynamic";
import type { HomeSlider } from "@/features/home/types/home.types";

type SwiperSliderProps = {
    slides: HomeSlider[];
};

const SwiperSliderContent = dynamic<SwiperSliderProps>(
    () => import("./SwiperSliderContent"),
    {
        ssr: false,
        loading: () => (
            <section className="h-[50vh] min-h-[360px] max-h-[700px] w-full animate-pulse bg-gray-200" />
        ),
    }
);

export default function SwiperSlider({ slides }: SwiperSliderProps) {
    return <SwiperSliderContent slides={slides} />;
}
