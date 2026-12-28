"use client";

import { Suspense } from "react";
import EditMovieModal from "@/features/movies/components/EditMovieModal";

export default function UpdateMoviePage() {
    return (
        <Suspense
            fallback={
                <div className="p-6 text-center text-white">
                    در حال بارگذاری...
                </div>
            }
        >
            <EditMovieModal />
        </Suspense>
    );
}