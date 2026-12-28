"use client";

import { useState } from "react";
import { useGetUsersQuery } from "@/features/users/api/usersApi";
import type { AdminUser } from "@/features/users/types/user.types";
import UsersPagination from "@/features/users/components/UsersPagination";
import { useRouter } from "next/navigation";
import { useDeleteUserMutation } from "@/features/users/api/usersApi";

const PER_PAGE = 12;

function getErrorMessage(error: unknown): string {
    if (typeof error === "object" && error !== null && "data" in error) {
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

    return "دریافت اطلاعات کاربران با خطا مواجه شد.";
}

function formatDate(date: string | null): string {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(parsedDate);
}


function UserIdentity({ user }: { user: AdminUser }) {
    const displayName = user.name || user.username;

    return (
        <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-600/20">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-6 w-6"
                >
                    <path
                        d="M20 21a8 8 0 0 0-16 0"
                    />
                    <circle cx="12" cy="8" r="4" />
                </svg>
            </div>

            <div className="min-w-0">
                <p className="truncate font-semibold text-white">
                    {displayName}
                </p>

                <p className="truncate text-xs text-zinc-500">
                    @{user.username}
                </p>
            </div>
        </div>
    );
}



function UserRoles({ roles }: { roles: string[] }) {
    if (!roles.length) {
        return <span className="text-xs text-zinc-500">بدون نقش</span>;
    }

    return (
        <div className="flex flex-wrap gap-1.5">
            {roles.map((role) => (
                <span
                    key={role}
                    className="rounded-lg border border-red-500/20 bg-red-500/10 px-2.5 py-1 text-xs text-red-400"
                >
                    {role}
                </span>
            ))}
        </div>
    );
}

function LoadingRows() {
    return (
        <>
            {Array.from({ length: 6 }).map((_, index) => (
                <tr key={index} className="border-b border-white/5">
                    {Array.from({ length: 6 }).map((__, cellIndex) => (
                        <td key={cellIndex} className="px-5 py-5">
                            <div className="h-4 animate-pulse rounded bg-zinc-800" />
                        </td>
                    ))}
                </tr>
            ))}
        </>
    );
}

export default function UsersListView() {
    const [page, setPage] = useState(1);

    const router = useRouter();

    const [deleteUser, { isLoading: isDeleting }] =
        useDeleteUserMutation();

    const [deletingUserId, setDeletingUserId] = useState<number | null>(null);

    async function handleDeleteUser(id: number) {
        const confirmed = window.confirm(
            "آیا مطمئن هستید که می‌خواهید این کاربر را حذف کنید؟"
        );

        if (!confirmed) return;

        try {
            setDeletingUserId(id);
            await deleteUser(id).unwrap();
            alert("کاربر با موفقیت حذف شد.");
        } catch {
            alert("حذف کاربر انجام نشد.");
        } finally {
            setDeletingUserId(null);
        }
    }



    const {
        data,
        error,
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useGetUsersQuery({
        page,
        perPage: PER_PAGE,
    });

    const users = data?.data.users ?? [];
    const pagination = data?.data.pagination;

    const currentPage = pagination?.current_page ?? page;
    const lastPage = pagination?.last_page ?? 1;
    const totalUsers = pagination?.total ?? 0;

    const changePage = (nextPage: number) => {
        if (nextPage < 1 || nextPage > lastPage) return;
        setPage(nextPage);
    };

    return (
        <section dir="rtl" className="w-full space-y-6 text-white">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold">
                        مدیریت کاربران
                    </h1>

                    <p className="mt-2 text-sm text-zinc-400">
                        مشاهده و مدیریت کاربران ثبت‌نام‌شده در مووینما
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

            {/* Statistics */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">
                <p className="text-sm text-zinc-400">
                    تعداد کل کاربران
                </p>

                <div className="mt-3 flex items-end gap-2">
                    <span className="text-3xl font-bold text-white">
                        {totalUsers.toLocaleString("fa-IR")}
                    </span>

                    <span className="mb-1 text-sm text-zinc-500">
                        کاربر
                    </span>
                </div>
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

            {/* Users Table */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <h2 className="font-bold">فهرست کاربران</h2>

                    {isFetching && !isLoading && (
                        <span className="text-xs text-red-400">
                            در حال بروزرسانی...
                        </span>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-right">
                        <thead className="bg-black/20 text-xs text-zinc-400">
                        <tr>
                            <th className="px-4 py-4 font-medium">
                                شناسه
                            </th>

                            <th className="px-5 py-4 font-medium">
                                کاربر
                            </th>

                            <th className="px-5 py-4 font-medium">
                                شماره موبایل
                            </th>

                            <th className="px-5 py-4 font-medium">
                                ایمیل
                            </th>

                            <th className="px-5 py-4 font-medium">
                                نقش‌ها
                            </th>

                            <th className="px-5 py-4 font-medium">
                                عملیات
                            </th>

                            <th className="px-5 py-4 font-medium">
                                تاریخ ثبت ‌نام
                            </th>
                        </tr>
                        </thead>

                        <tbody>
                        {isLoading ? (
                            <LoadingRows />
                        ) : !isError && users.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-5 py-12 text-center text-sm text-zinc-500"
                                >
                                    کاربری برای نمایش وجود ندارد.
                                </td>
                            </tr>
                        ) : (
                            users.map((user) => (
                                <tr
                                    key={user.id}
                                    className="border-b border-white/5 transition last:border-0 hover:bg-white/[0.02]"
                                >
                                    <td className="px-4 py-4 text-zinc-400">
                                        {user.id}
                                    </td>

                                    <td className="px-5 py-4">
                                        <UserIdentity user={user} />
                                    </td>

                                    <td className="px-5 py-4 text-sm text-zinc-300">
                                        {user.mobile || "—"}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-zinc-300">
                                        {user.email || "—"}
                                    </td>

                                    <td className="px-5 py-4">
                                        <UserRoles roles={user.roles} />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.push(`/dashboard/user/update?id=${user.id}`)
                                                }
                                                className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs text-blue-400 transition hover:bg-blue-500/20"
                                            >
                                                ویرایش
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDeleteUser(user.id)}
                                                disabled={isDeleting && deletingUserId === user.id}
                                                className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                                            >
                                                {deletingUserId === user.id ? "در حال حذف..." : "حذف"}
                                            </button>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-zinc-400">
                                        {formatDate(user.created_at)}
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {!isLoading && !isError && pagination && (
                    <div className="space-y-4 border-t border-white/10 px-5 py-4">
                        <p className="text-center text-sm text-zinc-500">
                            نمایش {pagination.from ?? "—"} تا {pagination.to ?? "—"}
                            {" از "}
                            {totalUsers.toLocaleString("fa-IR")} کاربر
                        </p>

                        <UsersPagination
                            currentPage={currentPage}
                            totalPages={lastPage}
                            onPageChange={setPage}
                        />
                    </div>
                )}


            </div>
        </section>
    );
}
