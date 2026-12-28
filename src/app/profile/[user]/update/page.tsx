"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import { toast } from "react-toastify";

import {
    useGetProfileQuery,
    useUpdateProfileMutation,
    type AuthUser,
} from "@/features/auth/api/authApi";

import {
    profileSchema,
    type ProfileFormData,
} from "@/features/auth/schemas/profile.schema";

import { getAuthApiError } from "@/features/auth/utils/auth-error";

export default function EditProfilePage() {
    const params = useParams<{ user: string }>();
    const username = decodeURIComponent(params.user);

    const { data, isLoading, isError } = useGetProfileQuery();

    if (isLoading) {
        return (
            <main
                dir="rtl"
                className="flex min-h-screen items-center justify-center bg-[#090909] text-white"
            >
                در حال دریافت اطلاعات...
            </main>
        );
    }

    if (isError || !data?.data?.user) {
        return (
            <main
                dir="rtl"
                className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#090909] text-white"
            >
                <p>اطلاعات کاربر دریافت نشد.</p>

                <Link
                    href="/auth/login"
                    className="rounded-xl bg-red-600 px-6 py-3"
                >
                    ورود به حساب
                </Link>
            </main>
        );
    }

    const user = data.data.user;

    if (username !== user.username) {
        return (
            <main
                dir="rtl"
                className="flex min-h-screen items-center justify-center bg-[#090909] text-white"
            >
                شما اجازه ویرایش این پروفایل را ندارید.
            </main>
        );
    }

    return <ProfileEditForm key={user.id} user={user} />;
}

type ProfileEditFormProps = {
    user: AuthUser;
};

function ProfileEditForm({ user }: ProfileEditFormProps) {
    const router = useRouter();

    const [updateProfile, { isLoading: isSaving }] =
        useUpdateProfileMutation();

    const [formData, setFormData] = useState<ProfileFormData>({
        name: user.name ?? "",
        email: user.email ?? "",
        mobile: user.mobile ?? "",
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const [photo, setPhoto] = useState<File | null>(null);
    const [photoPreview, setPhotoPreview] = useState("");

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [apiError, setApiError] = useState("");

    // آزاد کردن آدرس موقت تصویر هنگام تغییر یا خروج از صفحه
    useEffect(() => {
        return () => {
            if (photoPreview) {
                URL.revokeObjectURL(photoPreview);
            }
        };
    }, [photoPreview]);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));

        setApiError("");
    }

    function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error("فرمت عکس باید JPG، PNG یا WEBP باشد.");
            event.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            toast.error("حجم عکس نباید بیشتر از ۲ مگابایت باشد.");
            event.target.value = "";
            return;
        }

        setPhoto(file);
        setPhotoPreview(URL.createObjectURL(file));
        setApiError("");
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setErrors({});
        setApiError("");

        const validation = profileSchema.safeParse(formData);

        if (!validation.success) {
            const fieldErrors: Record<string, string> = {};

            validation.error.issues.forEach((issue) => {
                const field = issue.path[0];

                if (field) {
                    fieldErrors[String(field)] = issue.message;
                }
            });

            setErrors(fieldErrors);
            return;
        }

        const formDataToSend = new FormData();

        formDataToSend.append("name", formData.name);
        formDataToSend.append("email", formData.email);
        formDataToSend.append("mobile", formData.mobile);

        if (photo) {
            formDataToSend.append("photo", photo);
        }

        if (formData.password) {
            formDataToSend.append(
                "current_password",
                formData.current_password
            );

            formDataToSend.append(
                "password",
                formData.password
            );

            formDataToSend.append(
                "password_confirmation",
                formData.password_confirmation
            );
        }

        try {
            const response = await updateProfile(formDataToSend).unwrap();

            toast.success(
                response.message || "پروفایل با موفقیت ویرایش شد."
            );

            router.push(`/profile/${encodeURIComponent(user.username)}`);
        } catch (error: unknown) {
            const apiResult = getAuthApiError(
                error,
                "ویرایش پروفایل انجام نشد. دوباره تلاش کنید."
            );

            setErrors(apiResult.fieldErrors);
            setApiError(apiResult.message);
        }
    }

    const inputClass =
        "mt-2 w-full rounded-xl border border-white/10 bg-[#0d0d0d] px-4 py-3 text-sm text-white outline-none transition focus:border-red-500";

    const labelClass = "text-sm font-medium text-gray-300";

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#090909] px-4 py-10 text-white sm:px-6"
        >
            <div className="mx-auto max-w-3xl">

                <div className="mb-8">
                    <h1 className="border-r-4 border-red-600 pr-3 text-2xl font-extrabold">
                        ویرایش پروفایل
                    </h1>

                    <p className="mt-3 text-sm text-gray-400">
                        اطلاعات حساب کاربری خود را ویرایش کنید.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-8 rounded-3xl border border-white/10 bg-[#151515] p-6 sm:p-8"
                >
                    {/* عکس پروفایل */}
                    <section className="flex flex-col items-center gap-4">
                        <Avatar
                            src={photoPreview || user.photo || undefined}
                            alt={user.name || user.username}
                            sx={{
                                width: 112,
                                height: 112,
                                bgcolor: "#351111",
                                fontSize: 36,
                            }}
                        >
                            {user.username.charAt(0).toUpperCase()}
                        </Avatar>

                        <label className="cursor-pointer rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-bold text-red-400 transition hover:bg-red-500/20">
                            انتخاب عکس پروفایل

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handlePhotoChange}
                                className="hidden"
                            />
                        </label>

                        <p className="text-xs text-gray-500">
                            فرمت JPG، PNG یا WEBP - حداکثر ۲ مگابایت
                        </p>
                    </section>

                    <div className="grid gap-6 sm:grid-cols-2">

                        {/* نام کاربری */}
                        <div>
                            <label className={labelClass}>
                                نام کاربری
                            </label>

                            <input
                                value={user.username}
                                readOnly
                                dir="ltr"
                                className={`${inputClass} cursor-not-allowed text-gray-500`}
                            />

                            <p className="mt-2 text-xs text-gray-500">
                                نام کاربری قابل تغییر نیست.
                            </p>
                        </div>

                        {/* نام و نام خانوادگی */}
                        <div>
                            <label className={labelClass}>
                                نام و نام خانوادگی
                            </label>

                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={inputClass}
                                placeholder="نام خود را وارد کنید"
                            />

                            {errors.name && (
                                <p className="mt-2 text-xs text-red-400">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* ایمیل */}
                        <div>
                            <label className={labelClass}>
                                ایمیل
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                dir="ltr"
                                className={inputClass}
                                placeholder="example@email.com"
                            />

                            {errors.email && (
                                <p className="mt-2 text-xs text-red-400">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* موبایل */}
                        <div>
                            <label className={labelClass}>
                                شماره موبایل
                            </label>

                            <input
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                dir="ltr"
                                className={inputClass}
                                placeholder="09123456789"
                            />

                            {errors.mobile && (
                                <p className="mt-2 text-xs text-red-400">
                                    {errors.mobile}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* تغییر رمز عبور */}
                    <section className="border-t border-white/10 pt-7">
                        <h2 className="mb-2 text-lg font-bold">
                            تغییر رمز عبور
                        </h2>

                        <p className="mb-6 text-xs text-gray-500">
                            اگر قصد تغییر رمز ندارید، این قسمت را خالی بگذارید.
                        </p>

                        <div className="space-y-5">

                            <div>
                                <label className={labelClass}>
                                    رمز عبور فعلی
                                </label>

                                <input
                                    type="password"
                                    name="current_password"
                                    value={formData.current_password}
                                    onChange={handleChange}
                                    className={inputClass}
                                    autoComplete="current-password"
                                />

                                {errors.current_password && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.current_password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>
                                    رمز عبور جدید
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={inputClass}
                                    autoComplete="new-password"
                                />

                                {errors.password && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>
                                    تکرار رمز عبور جدید
                                </label>

                                <input
                                    type="password"
                                    name="password_confirmation"
                                    value={formData.password_confirmation}
                                    onChange={handleChange}
                                    className={inputClass}
                                    autoComplete="new-password"
                                />

                                {errors.password_confirmation && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.password_confirmation}
                                    </p>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* خطای کلی API */}
                    {apiError && (
                        <div
                            role="alert"
                            className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-400"
                        >
                            {apiError}
                        </div>
                    )}

                    {/* دکمه‌ها */}
                    <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="rounded-xl bg-red-600 px-8 py-3 text-sm font-bold transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}
                        </button>

                        <Link
                            href={`/profile/${encodeURIComponent(user.username)}`}
                            className="rounded-xl border border-white/10 px-8 py-3 text-center text-sm font-bold text-gray-300 transition hover:bg-white/5"
                        >
                            انصراف
                        </Link>
                    </div>
                </form>
            </div>
        </main>
    );
}
