export default function FilmCardSkeleton() {
    return (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">
            {/* تصویر فیلم */}
            <div className="aspect-[2/3] w-full animate-pulse bg-[#292929]" />

            {/* اطلاعات فیلم */}
            <div className="space-y-3 p-3 sm:p-4">
                <div className="h-4 w-3/4 animate-pulse rounded-md bg-[#292929]" />

                <div className="h-3 w-1/2 animate-pulse rounded-md bg-[#222222]" />

                <div className="flex items-center justify-between pt-2">
                    <div className="h-3 w-10 animate-pulse rounded-md bg-[#292929]" />
                    <div className="h-3 w-20 animate-pulse rounded-md bg-[#292929]" />
                </div>
            </div>
        </div>
    );
}
