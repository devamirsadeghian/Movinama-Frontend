"use client";

import { useContext } from "react";

import {
    PeopleAltRounded,
    MovieRounded,
    ViewCarouselRounded,
    CategoryRounded,
    PersonAddAlt1Rounded,
    AddCircleOutlineRounded,
    VideoLibraryRounded,
    AddPhotoAlternateRounded,
    ArrowBackRounded,
} from "@mui/icons-material";

import { TabContext } from "@/context/TabContext";
import { useGetAdminDashboardQuery } from "@/features/dashboard/api/dashboardApi";

function formatDate(date: string): string {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(parsedDate);
}

function getErrorMessage(error: unknown): string {
    if (
        typeof error === "object" &&
        error !== null &&
        "data" in error
    ) {
        const data = error.data;

        if (
            typeof data === "object" &&
            data !== null &&
            "message" in data &&
            typeof data.message === "string"
        ) {
            return data.message;
        }
    }

    return "دریافت اطلاعات داشبورد با خطا مواجه شد.";
}

const quickActions = [
    {
        title: "ایجاد کاربر",
        icon: <PersonAddAlt1Rounded />,
        tabIndex: 1,
    },
    {
        title: "ایجاد فیلم",
        icon: <MovieRounded />,
        tabIndex: 3,
    },
    {
        title: "ایجاد اسلایدر",
        icon: <AddPhotoAlternateRounded />,
        tabIndex: 5,
    },
    {
        title: "ایجاد ژانر",
        icon: <AddCircleOutlineRounded />,
        tabIndex: 7,
    },
];

const managementLinks = [
    {
        title: "لیست کاربران",
        icon: <PeopleAltRounded />,
        tabIndex: 2,
    },
    {
        title: "لیست فیلم‌ها",
        icon: <VideoLibraryRounded />,
        tabIndex: 4,
    },
    {
        title: "لیست اسلایدرها",
        icon: <ViewCarouselRounded />,
        tabIndex: 6,
    },
    {
        title: "لیست ژانرها",
        icon: <CategoryRounded />,
        tabIndex: 8,
    },
];

export default function DashboardOverview() {
    const { handlePageNumber } = useContext(TabContext);

    const {
        data,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useGetAdminDashboardQuery();

    const handleNavigate = (tabIndex: number) => {
        handlePageNumber(null as never, tabIndex);
    };

    const statistics = [
        {
            title: "تعداد کاربران",
            value: data?.data.statistics.users_count ?? 0,
            icon: <PeopleAltRounded />,
        },
        {
            title: "تعداد فیلم‌ها",
            value: data?.data.statistics.movies_count ?? 0,
            icon: <MovieRounded />,
        },
        {
            title: "اسلایدرهای فعال",
            value: data?.data.statistics.active_sliders_count ?? 0,
            icon: <ViewCarouselRounded />,
        },
        {
            title: "تعداد ژانرها",
            value: data?.data.statistics.genres_count ?? 0,
            icon: <CategoryRounded />,
        },
    ];

    return (
        <section dir="rtl" className="w-full space-y-6 text-white">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold">
                        داشبورد مدیریت
                    </h1>

                    <p className="mt-2 text-sm text-zinc-400">
                        به پنل مدیریت مووینما خوش آمدید.
                        در این قسمت می‌توانید وضعیت کلی سایت را مشاهده کنید.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => refetch()}
                    disabled={isFetching}
                    className="rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm transition hover:border-red-500/50 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isFetching ? "در حال دریافت..." : "بروزرسانی اطلاعات"}
                </button>
            </div>

            {/* Error */}
            {isError && (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5">
                    <p className="font-semibold text-red-400">
                        دریافت اطلاعات ناموفق بود
                    </p>

                    <p className="mt-2 text-sm text-zinc-300">
                        {getErrorMessage(error)}
                    </p>

                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium transition hover:bg-red-700"
                    >
                        تلاش مجدد
                    </button>
                </div>
            )}

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statistics.map((item, index) => (
                    <div
                        key={item.title}
                        className="rounded-2xl border border-white/10 bg-zinc-900 p-5"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-zinc-400">
                                {item.title}
                            </p>

                            <div
                                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                                    [
                                        "bg-red-500/10 text-red-400",
                                        "bg-blue-500/10 text-blue-400",
                                        "bg-green-500/10 text-green-400",
                                        "bg-yellow-500/10 text-yellow-400",
                                    ][index]
                                }`}
                            >
                                {item.icon}
                            </div>
                        </div>

                        {isLoading ? (
                            <div className="mt-4 h-9 w-20 animate-pulse rounded-lg bg-zinc-800" />
                        ) : (
                            <p className="mt-4 text-3xl font-bold text-white">
                                {item.value.toLocaleString("fa-IR")}
                            </p>
                        )}

                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">
                <h2 className="mb-5 font-bold">
                    دسترسی سریع
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {quickActions.map((action) => (
                        <button
                            key={action.tabIndex}
                            type="button"
                            onClick={() => handleNavigate(action.tabIndex)}
                            className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm transition hover:border-red-500/50 hover:bg-red-500/5 hover:text-red-400"
                        >
                            <span className="text-red-400">
                                {action.icon}
                            </span>

                            {action.title}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 mt-6">
                    {managementLinks.map((item) => (
                        <button
                            key={item.tabIndex}
                            type="button"
                            onClick={() => handleNavigate(item.tabIndex)}
                            className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm transition hover:border-red-500/50 hover:bg-red-500/5 hover:text-red-400"
                        >
                            <span className="text-red-400">
                                {item.icon}
                            </span>
                                {item.title}
                        </button>
                    ))}
                </div>

            </div>




            {/* Latest Users */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <h2 className="font-bold">
                        آخرین کاربران
                    </h2>

                    <button
                        type="button"
                        onClick={() => handleNavigate(2)}
                        className="flex items-center gap-1 text-sm text-red-400 transition hover:text-red-300"
                    >
                        مشاهده همه
                        <ArrowBackRounded fontSize="small" />
                    </button>
                </div>

                <div className="px-5">
                    {isLoading ? (
                        Array.from({ length: 3 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 border-b border-white/5 py-4 last:border-0"
                            >
                                <div className="h-11 w-11 animate-pulse rounded-xl bg-zinc-800" />

                                <div className="flex-1 space-y-2">
                                    <div className="h-3 w-32 animate-pulse rounded bg-zinc-800" />
                                    <div className="h-3 w-20 animate-pulse rounded bg-zinc-800" />
                                </div>
                            </div>
                        ))
                    ) : data?.data.latest_users.length ? (
                        data.data.latest_users.map((user, index) => (
                            <div key={user.id}>
                                <div className="flex items-center gap-3 py-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-600/20">
                                        <PeopleAltRounded />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-white">
                                            {user.name || user.username}
                                        </p>

                                        <p className="mt-1 truncate text-xs text-zinc-500">
                                            @{user.username}
                                        </p>
                                    </div>

                                    <span className="shrink-0 text-xs text-zinc-400">
                                        {formatDate(user.created_at)}
                                    </span>
                                </div>

                                {index !== data.data.latest_users.length - 1 && (
                                    <div className="border-b border-white/5" />
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="py-10 text-center text-sm text-zinc-500">
                            کاربری برای نمایش وجود ندارد.
                        </p>
                    )}
                </div>
            </div>

            {/* Latest Movies */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <h2 className="font-bold">
                        آخرین فیلم‌ها
                    </h2>

                    <button
                        type="button"
                        onClick={() => handleNavigate(4)}
                        className="flex items-center gap-1 text-sm text-red-400 transition hover:text-red-300"
                    >
                        مشاهده همه
                        <ArrowBackRounded fontSize="small" />
                    </button>
                </div>

                <div className="px-5">
                    {isLoading ? (
                        Array.from({ length: 3 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 border-b border-white/5 py-4 last:border-0"
                            >
                                <div className="h-[68px] w-12 animate-pulse rounded-lg bg-zinc-800" />

                                <div className="flex-1 space-y-2">
                                    <div className="h-3 w-40 animate-pulse rounded bg-zinc-800" />
                                    <div className="h-3 w-24 animate-pulse rounded bg-zinc-800" />
                                </div>
                            </div>
                        ))
                    ) : data?.data.latest_movies.length ? (
                        data.data.latest_movies.map((movie, index) => (
                            <div key={movie.id}>
                                <div className="flex items-center gap-3 py-4">
                                    {movie.poster ? (
                                        <img
                                            src={movie.poster}
                                            alt={movie.title_fa}
                                            className="h-[68px] w-12 shrink-0 rounded-lg bg-zinc-800 object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-[68px] w-12 shrink-0 items-center justify-center rounded-lg bg-black/30 text-zinc-500">
                                            <MovieRounded />
                                        </div>
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-white">
                                            {movie.title_fa}
                                        </p>

                                        <p className="mt-1 truncate text-xs text-zinc-500">
                                            {movie.title_en}
                                        </p>

                                        <p className="mt-1 text-xs text-zinc-500">
                                            {formatDate(movie.created_at)}
                                        </p>
                                    </div>

                                    <span
                                        className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs ${
                                            movie.status === "published"
                                                ? "border-green-500/20 bg-green-500/10 text-green-400"
                                                : movie.status === "draft"
                                                    ? "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
                                                    : "border-white/10 bg-white/5 text-zinc-400"
                                        }`}
                                    >
                                        {movie.status === "published"
                                            ? "منتشرشده"
                                            : movie.status === "draft"
                                                ? "پیش‌نویس"
                                                : "آرشیوشده"}
                                    </span>
                                </div>

                                {index !== data.data.latest_movies.length - 1 && (
                                    <div className="border-b border-white/5" />
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="py-10 text-center text-sm text-zinc-500">
                            فیلمی برای نمایش وجود ندارد.
                        </p>
                    )}
                </div>
            </div>


        </section>
    );
}
