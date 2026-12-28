"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { registerSchema } from "@/features/auth/schemas/auth.schema";
import { useRegisterMutation } from "@/features/auth/api/authApi";
import { getAuthApiError } from "@/features/auth/utils/auth-error";

import {
    LockOutlined,
    Visibility,
    VisibilityOff,
    MovieOutlined,
    AccountCircleOutlined,
} from "@mui/icons-material";

export default function RegisterPage() {
    const router = useRouter();

    const [register, { isLoading }] = useRegisterMutation();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [apiError, setApiError] = useState("");
    const [success, setSuccess] = useState("");

    const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setErrors({});
        setApiError("");
        setSuccess("");

        // مرحله اول: اعتبارسنجی اطلاعات با Zod
        const result = registerSchema.safeParse({
            username,
            password,
            confirmPassword,
        });

        if (!result.success) {
            const fieldErrors: Record<string, string> = {};

            result.error.issues.forEach((issue) => {
                const field = String(issue.path[0]);

                if (!fieldErrors[field]) {
                    fieldErrors[field] = issue.message;
                }
            });

            setErrors(fieldErrors);
            return;
        }

        // مرحله دوم: ارسال درخواست ثبت‌نام
        try {
            const response = await register(result.data).unwrap();

            setSuccess(response.message || "ثبت‌نام با موفقیت انجام شد.");

            // مرحله سوم: انتقال به صفحه اصلی
            router.replace("/");
            router.refresh();
        } catch (error: unknown) {
            const apiResult = getAuthApiError(
                error,
                "ثبت‌نام انجام نشد. دوباره تلاش کنید."
            );

            setErrors(apiResult.fieldErrors);
            setApiError(apiResult.message);
        }
    };

    return (
        <main
            dir="rtl"
            className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090909] px-4 py-10 text-white"
        >
            {/* نور پس‌زمینه */}
            <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[130px]" />

            <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-red-600/10 blur-[130px]" />

            <div className="relative w-full max-w-md">
                {/* لوگو */}
                <Link
                    href="/"
                    className="mb-7 flex items-center justify-center gap-3 text-2xl font-extrabold text-white no-underline"
                >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 shadow-lg shadow-red-600/20">
                        <MovieOutlined sx={{ fontSize: 30 }} />
                    </span>

                    مووی
                    <span className="text-red-500">نما</span>
                </Link>

                {/* کارت ثبت‌نام */}
                <div className="rounded-3xl border border-white/10 bg-[#151515]/95 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8">
                    <div className="mb-7 text-center">
                        <h1 className="text-2xl font-extrabold">
                            ایجاد حساب کاربری
                        </h1>

                        <p className="mt-3 text-sm leading-7 text-gray-400">
                            به خانواده مووی نما بپیوند و از تماشای فیلم‌ها لذت ببر.
                        </p>
                    </div>

                    <form
                        onSubmit={handleRegister}
                        className="space-y-4"
                        aria-busy={isLoading}
                    >
                        {/* نام کاربری */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                نام کاربری
                            </label>

                            <div className="relative">
                                <AccountCircleOutlined
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                                    fontSize="small"
                                />

                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => {
                                        setUsername(e.target.value);

                                        setErrors((prev) => ({
                                            ...prev,
                                            username: "",
                                        }));

                                        setApiError("");
                                        setSuccess("");
                                    }}
                                    placeholder="نام کاربری خود را وارد کنید"
                                    autoComplete="username"
                                    dir="ltr"
                                    aria-invalid={Boolean(errors.username)}
                                    className={`w-full rounded-xl border bg-[#0c0c0c] py-3.5 pr-12 pl-4 text-right text-sm text-white outline-none transition placeholder:text-gray-600 focus:ring-2 focus:ring-red-500/10 ${
                                        errors.username
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-red-500"
                                    }`}
                                />
                            </div>

                            {errors.username && (
                                <p className="mt-2 text-xs text-red-400">
                                    {errors.username}
                                </p>
                            )}
                        </div>

                        {/* رمز عبور */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                رمز عبور
                            </label>

                            <div className="relative">
                                <LockOutlined
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                                    fontSize="small"
                                />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);

                                        setErrors((prev) => ({
                                            ...prev,
                                            password: "",
                                            confirmPassword: "",
                                        }));

                                        setApiError("");
                                        setSuccess("");
                                    }}
                                    placeholder="حداقل ۸ کاراکتر"
                                    autoComplete="new-password"
                                    aria-invalid={Boolean(errors.password)}
                                    className={`w-full rounded-xl border bg-[#0c0c0c] py-3.5 pr-12 pl-12 text-sm text-white outline-none transition placeholder:text-gray-600 focus:ring-2 focus:ring-red-500/10 ${
                                        errors.password
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-red-500"
                                    }`}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    aria-label={
                                        showPassword
                                            ? "مخفی کردن رمز عبور"
                                            : "نمایش رمز عبور"
                                    }
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-white"
                                >
                                    {showPassword ? (
                                        <VisibilityOff fontSize="small" />
                                    ) : (
                                        <Visibility fontSize="small" />
                                    )}
                                </button>
                            </div>

                            {errors.password && (
                                <p className="mt-2 text-xs text-red-400">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* تکرار رمز عبور */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                تکرار رمز عبور
                            </label>

                            <div className="relative">
                                <LockOutlined
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                                    fontSize="small"
                                />

                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={confirmPassword}
                                    onChange={(e) => {
                                        setConfirmPassword(e.target.value);

                                        setErrors((prev) => ({
                                            ...prev,
                                            confirmPassword: "",
                                        }));

                                        setApiError("");
                                        setSuccess("");
                                    }}
                                    placeholder="رمز عبور را دوباره وارد کنید"
                                    autoComplete="new-password"
                                    aria-invalid={Boolean(
                                        errors.confirmPassword
                                    )}
                                    className={`w-full rounded-xl border bg-[#0c0c0c] py-3.5 pr-12 pl-12 text-sm text-white outline-none transition placeholder:text-gray-600 focus:ring-2 focus:ring-red-500/10 ${
                                        errors.confirmPassword
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-red-500"
                                    }`}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            (prev) => !prev
                                        )
                                    }
                                    aria-label={
                                        showConfirmPassword
                                            ? "مخفی کردن تکرار رمز"
                                            : "نمایش تکرار رمز"
                                    }
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-white"
                                >
                                    {showConfirmPassword ? (
                                        <VisibilityOff fontSize="small" />
                                    ) : (
                                        <Visibility fontSize="small" />
                                    )}
                                </button>
                            </div>

                            {errors.confirmPassword && (
                                <p className="mt-2 text-xs text-red-400">
                                    {errors.confirmPassword}
                                </p>
                            )}
                        </div>

                        {/* خطای API */}
                        {apiError && (
                            <div
                                role="alert"
                                className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-400"
                            >
                                {apiError}
                            </div>
                        )}

                        {/* پیام موفقیت */}
                        {success && (
                            <div
                                role="status"
                                className="rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm leading-6 text-green-400"
                            >
                                {success}
                            </div>
                        )}

                        {/* قوانین */}
                        <label className="flex cursor-pointer items-start gap-2 text-xs leading-6 text-gray-400">
                            <input
                                type="checkbox"
                                required
                                className="mt-1 h-4 w-4 accent-red-600"
                            />

                            <span>
                                با ثبت‌نام، قوانین و مقررات سایت را می‌پذیرم.
                            </span>
                        </label>

                        {/* دکمه ثبت‌نام */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full rounded-xl bg-red-600 py-3.5 font-bold text-white shadow-lg shadow-red-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-red-600/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                        >
                            {isLoading
                                ? "در حال ایجاد حساب..."
                                : "ساخت حساب کاربری"}
                        </button>
                    </form>

                    {/* لینک ورود */}
                    <div className="mt-7 border-t border-white/10 pt-6 text-center">
                        <p className="text-sm text-gray-400">
                            قبلاً ثبت‌نام کرده‌ای؟

                            <Link
                                href="/auth/login"
                                className="mr-2 font-bold text-red-500 transition hover:text-red-400"
                            >
                                وارد شو
                            </Link>
                        </p>
                    </div>
                </div>

                <Link
                    href="/"
                    className="mt-7 block text-center text-sm text-gray-500 transition hover:text-white"
                >
                    ← بازگشت به صفحه اصلی
                </Link>
            </div>
        </main>
    );
}