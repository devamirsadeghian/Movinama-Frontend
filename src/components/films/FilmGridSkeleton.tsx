import FilmCardSkeleton from "./FilmCardSkeleton";

interface FilmGridSkeletonProps {
    count?: number;
}

export default function FilmGridSkeleton({
    count = 8,
}: FilmGridSkeletonProps) {
    return (
        <div
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-6"
            aria-label="در حال بارگذاری فیلم‌ها"
            aria-busy="true"
        >
            {Array.from({ length: count }).map((_, index) => (
                <FilmCardSkeleton key={index} />
            ))}
        </div>
    );
}

// برای استفاده
// <FilmGridSkeleton count={8} />
// <FilmGridSkeleton count={12} />