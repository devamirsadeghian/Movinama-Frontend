import FilmCard from "./FilmCard";
import type { Film } from "@/features/movies/types/film.types";

interface FilmGridProps {
    films: Film[];
}

export default function FilmGrid({ films }: FilmGridProps) {
    if (films.length === 0) {
        return (
            <div className="rounded-2xl border border-white/10 bg-[#151515] py-20 text-center">
                <p className="text-lg font-bold text-gray-300">
                    فیلمی یافت نشد!
                </p>

                <p className="mt-3 text-sm text-gray-500">
                    در حال حاضر هیچ فیلمی برای نمایش وجود ندارد.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 sm:gap-6">
            {films.map((film) => (
                <FilmCard key={film.id} film={film} />
            ))}
        </div>
    );
}