"use client";

import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import { useParams } from "next/navigation";

import SubscriptionProgress from "@/components/profile/SubscriptionProgress";
import { useGetProfileQuery } from "@/features/auth/api/authApi";

export default function ProfileContent() {
    const params = useParams<{ user: string }>();

    const profileUsername = decodeURIComponent(params.user);

    const {
        data,
        isLoading,
        isError,
    } = useGetProfileQuery();

    const user = data?.data?.user;

    // این اطلاعات تا زمان پیاده‌سازی API اشتراک، نمونه هستند.
    const subscription = {
        plan: "اشتراک ویژه",
        remainingDays: 28,
        totalDays: 30,
        favoriteCount: 24,
        watchedCount: 86,
        reviewCount: 12,
    };

    // Loading
    if (isLoading) {
        return (
            <main
                dir="rtl"
                className="min-h-screen bg-[#090909] px-4 py-10 text-white sm:px-6"
            >
                <div className="mx-auto max-w-6xl animate-pulse space-y-6">
                    <div className="h-10 w-48 rounded-lg bg-white/10" />
                    <div className="h-48 rounded-3xl bg-white/10" />
                    <div className="h-64 rounded-3xl bg-white/10" />
                </div>
            </main>
        );
    }

    // خطای دریافت اطلاعات یا کاربر مهمان
    if (isError || !user) {
        return (
            <main
                dir="rtl"
                className="flex min-h-screen items-center justify-center bg-[#090909] px-4 text-white"
            >
                <div className="text-center">
                    <h1 className="text-xl font-bold">
                        اطلاعات حساب کاربری دریافت نشد
                    </h1>

                    <p className="mt-3 text-sm text-gray-400">
                        برای مشاهده پروفایل ابتدا وارد حساب کاربری شوید.
                    </p>

                    <Link
                        href="/auth/login"
                        className="mt-6 inline-block rounded-xl bg-red-600 px-6 py-3 text-sm font-bold transition hover:bg-red-700"
                    >
                        ورود به حساب
                    </Link>
                </div>
            </main>
        );
    }

    // جلوگیری از نمایش پروفایل کاربر دیگر در این صفحه شخصی
    if (profileUsername !== user.username) {
        return (
            <main
                dir="rtl"
                className="flex min-h-screen items-center justify-center bg-[#090909] px-4 text-white"
            >
                <div className="text-center">
                    <h1 className="text-xl font-bold">
                        پروفایل موردنظر پیدا نشد
                    </h1>

                    <p className="mt-3 text-sm text-gray-400">
                        این صفحه فقط برای نمایش پروفایل حساب واردشده است.
                    </p>

                    <Link
                        href={`/profile/${encodeURIComponent(user.username)}`}
                        className="mt-6 inline-block rounded-xl bg-red-600 px-6 py-3 text-sm font-bold transition hover:bg-red-700"
                    >
                        مشاهده پروفایل من
                    </Link>
                </div>
            </main>
        );
    }

    const subscriptionProgress =
        subscription.totalDays > 0
            ? (subscription.remainingDays / subscription.totalDays) * 100
            : 0;

    const joinDate = user.created_at
        ? new Date(user.created_at).toLocaleDateString("fa-IR")
        : "نامشخص";

    const roles = user.roles ?? [];

    const isAdmin = roles.includes("admin");

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#090909] px-4 py-10 text-white sm:px-6 lg:py-14"
        >
            <div className="mx-auto max-w-6xl">

                {/* Page Title */}
                <div className="mb-8">
                    <h1 className="border-r-4 border-red-600 pr-3 text-2xl font-extrabold sm:text-3xl">
                        پروفایل کاربری
                    </h1>

                    <p className="mt-3 text-sm text-gray-400">
                        اطلاعات حساب کاربری و وضعیت اشتراک خود را مدیریت کنید.
                    </p>
                </div>

                {/* Main Profile Card */}
                <section className="relative mb-8 overflow-hidden rounded-3xl border border-white/10 bg-[#151515] p-6 sm:p-8">
                    <div className="pointer-events-none absolute -left-20 -top-28 h-72 w-72 rounded-full bg-red-600/10 blur-[100px]" />

                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">

                        {/* Avatar */}
                        <div className="relative mb-3 flex h-28 w-28 shrink-0 items-center justify-center self-center rounded-full bg-gradient-to-br from-red-500 via-red-700 to-[#290707] p-1 shadow-[0_0_40px_rgba(220,38,38,0.2)] sm:self-auto">
                            <div className="flex h-full w-full items-center justify-center rounded-full border-4 border-[#151515] bg-[#100808]">
                                <Avatar
                                    src={user.photo || undefined}
                                    alt={user.name || user.username}
                                    sx={{
                                        width: 88,
                                        height: 88,
                                        bgcolor: "#351111",
                                        fontSize: 32,
                                    }}
                                >
                                    {user.username.charAt(0).toUpperCase()}
                                </Avatar>
                            </div>

                            <span className="absolute bottom-1 left-1 h-5 w-5 rounded-full border-4 border-[#151515] bg-green-500" />
                        </div>

                        {/* User Information */}
                        <div className="mb-3 flex-1 text-center sm:text-right">
                            <div className="mb-2 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                                <h2 className="text-2xl font-extrabold">
                                    {user.name || user.username}
                                </h2>

                                {isAdmin && (
                                    <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs font-bold text-yellow-400">
                                        مدیر سایت
                                    </span>
                                )}
                            </div>

                            <p
                                className="text-sm text-gray-400"
                                dir="ltr"
                            >
                                @{user.username}
                            </p>

                            <p className="mb-3 mt-3 text-xs text-gray-500">
                                عضو موویناما از {joinDate}
                            </p>

                            {/* User Roles */}
                            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                                {roles.map((role) => (
                                    <span
                                        key={role}
                                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-400"
                                    >
                                        {role}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Edit Profile */}
                        <Link
                            href={`/profile/${encodeURIComponent(user.username)}/update`}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold text-gray-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-white"
                        >
                            <span>✎</span>
                            ویرایش پروفایل
                        </Link>
                    </div>
                </section>

                {/* Subscription */}
                <section className="relative mb-8 overflow-hidden rounded-3xl border border-red-500/20 bg-gradient-to-l from-[#301010] via-[#1b1010] to-[#151515] p-6 sm:p-8">
                    <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-red-600/10 blur-[90px]" />

                    <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="m-1 flex shrink-0 items-center justify-center rounded-full border p-2 text-2xl text-yellow-500">
                                ★
                            </div>

                            <div>
                                <p className="text-sm text-gray-400">
                                    اشتراک فعلی شما
                                </p>

                                <h2 className="mt-1 text-xl font-extrabold text-yellow-400">
                                    {subscription.plan}
                                </h2>
                            </div>
                        </div>
                    </div>

                    {/* Subscription Progress */}
                    <div className="relative mt-8">
                        <div className="mb-3 flex justify-between text-xs text-gray-400">
                            <span>وضعیت اشتراک</span>

                            <span>
                                {subscription.remainingDays} روز باقی‌مانده از{" "}
                                {subscription.totalDays} روز
                            </span>
                        </div>

                        <SubscriptionProgress
                            value={subscriptionProgress}
                        />

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs text-gray-500">
                                برای ادامه تماشای بدون محدودیت، اشتراک خود را تمدید کنید.
                            </p>

                            <Link
                                href="/subscription"
                                className="rounded-xl bg-red-600 px-5 py-2.5 text-center text-sm font-bold transition hover:bg-red-700"
                            >
                                تمدید اشتراک
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Account Information and Activities */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                    {/* Account Information */}
                    <section className="rounded-3xl border border-white/10 bg-[#151515] p-6">
                        <div className="mb-6">
                            <h2 className="text-lg font-bold">
                                اطلاعات حساب
                            </h2>
                        </div>

                        <div className="space-y-5">
                            <InfoRow
                                label="نام کاربری"
                                value={user.username}
                                ltr
                            />

                            <InfoRow
                                label="نام و نام خانوادگی"
                                value={user.name}
                            />

                            <InfoRow
                                label="ایمیل کاربر"
                                value={user.email}
                                ltr
                            />

                            <InfoRow
                                label="شماره تماس"
                                value={user.mobile}
                                ltr
                            />

                            <InfoRow
                                label="تاریخ عضویت"
                                value={joinDate}
                            />

                            <InfoRow
                                label="نقش‌های کاربر"
                                value={roles.length ? roles.join("، ") : "بدون نقش"}
                            />

                            <InfoRow
                                label="وضعیت ایمیل"
                                value={
                                    user.email_verified_at
                                        ? "تأیید شده"
                                        : "تأیید نشده"
                                }
                            />
                        </div>
                    </section>

                    {/* Activities */}
                    <section className="rounded-3xl border border-white/10 bg-[#151515] p-6">
                        <h2 className="mb-6 text-lg font-bold">
                            فعالیت‌های من
                        </h2>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <ActivityCard
                                label="علاقه‌مندی‌ها"
                                value={subscription.favoriteCount}
                            />

                            <ActivityCard
                                label="فیلم‌های تماشا شده"
                                value={subscription.watchedCount}
                            />

                            <ActivityCard
                                label="دیدگاه‌ها"
                                value={subscription.reviewCount}
                            />
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

// Account Information Row
function InfoRow({
                     label,
                     value,
                     ltr = false,
                 }: {
    label: string;
    value: string | null;
    ltr?: boolean;
}) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-4">
            <span className="shrink-0 text-sm text-gray-500">
                {label}
            </span>

            <span
                className="break-all text-sm font-medium text-gray-200"
                dir={ltr ? "ltr" : "rtl"}
            >
                {value || "ثبت نشده"}
            </span>
        </div>
    );
}

// Activity Card
function ActivityCard({
                          label,
                          value,
                      }: {
    label: string;
    value: number;
}) {
    return (
        <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-center">
            <p className="text-2xl font-extrabold text-red-500">
                {value}
            </p>

            <p className="mt-2 text-xs text-gray-400">
                {label}
            </p>
        </div>
    );
}
