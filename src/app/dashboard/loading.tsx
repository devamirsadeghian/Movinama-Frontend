export default function DashboardLoading() {
    return (
        <div className="animate-pulse space-y-6">
            <div className="h-8 w-40 rounded-lg bg-white/10" />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-32 rounded-2xl bg-[#151515]"
                    />
                ))}
            </div>

            <div className="h-72 rounded-2xl bg-[#151515]" />
        </div>
    );
}