type UsersPaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

export default function UsersPagination({
                                            currentPage,
                                            totalPages,
                                            onPageChange,
                                        }: UsersPaginationProps) {
    if (totalPages <= 1) return null;

    const buttonClass =
        "flex h-10 items-center justify-center rounded-xl border px-4 text-sm transition duration-300";

    const activeClass =
        "border-red-600 bg-red-600 font-bold text-white shadow-lg shadow-red-600/20";

    const inactiveClass =
        "border-white/10 bg-[#151515] text-gray-400 hover:border-red-600/50 hover:bg-red-600/10 hover:text-red-500";

    const disabledClass =
        "cursor-not-allowed border-white/5 bg-[#111] text-gray-600";

    return (
        <nav
            aria-label="صفحه‌بندی کاربران"
            className="flex flex-wrap items-center justify-center gap-2"
        >
            <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className={`${buttonClass} ${
                    currentPage === 1 ? disabledClass : inactiveClass
                }`}
            >
                قبلی
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                    <button
                        key={page}
                        type="button"
                        onClick={() => onPageChange(page)}
                        aria-current={currentPage === page ? "page" : undefined}
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-bold transition ${
                            currentPage === page
                                ? activeClass
                                : inactiveClass
                        }`}
                    >
                        {page}
                    </button>
                )
            )}

            <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className={`${buttonClass} ${
                    currentPage === totalPages
                        ? disabledClass
                        : inactiveClass
                }`}
            >
                بعدی
            </button>
        </nav>
    );
}
