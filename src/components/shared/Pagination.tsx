import Link from "next/link";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    basePath?: string;
}

export default function Pagination({
    currentPage,
    totalPages,
    basePath = "/films",
}: PaginationProps) {
    if (totalPages <= 1) return null;

    const getPageUrl = (page: number) =>
        page === 1 ? basePath : `${basePath}?page=${page}`;

    const pageNumbers = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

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
            aria-label="صفحه‌بندی فیلم‌ها"
            className="mt-14 flex flex-wrap items-center justify-center gap-2"
        >
            {/* صفحه قبل */}
            {currentPage > 1 ? (
                <Link
                    href={getPageUrl(currentPage - 1)}
                    rel="prev"
                    className={`${buttonClass} ${inactiveClass}`}
                >
                    قبلی
                </Link>
            ) : (
                <span className={`${buttonClass} ${disabledClass}`}>
          قبلی
        </span>
            )}

            {/* شماره صفحات */}
            {pageNumbers.map((page) => (
                <Link
                    key={page}
                    href={getPageUrl(page)}
                    aria-label={`صفحه ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-bold transition duration-300 ${
                        currentPage === page ? activeClass : inactiveClass
                    }`}
                >
                    {page}
                </Link>
            ))}

            {/* صفحه بعد */}
            {currentPage < totalPages ? (
                <Link
                    href={getPageUrl(currentPage + 1)}
                    rel="next"
                    className={`${buttonClass} ${inactiveClass}`}
                >
                    بعدی
                </Link>
            ) : (
                <span className={`${buttonClass} ${disabledClass}`}>
          بعدی
        </span>
            )}
        </nav>
    );
}
