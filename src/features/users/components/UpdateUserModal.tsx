"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    useGetUserQuery,
    useUpdateUserMutation,
} from "@/features/users/api/usersApi";

import { updateUserSchema } from "@/features/users/schemas/user.schema";

type Props = {
    userId: number;
};

export default function UpdateUserModal({ userId }: Props) {
    const router = useRouter();

    const [passwordConfirmation, setPasswordConfirmation] = useState("");

    const {
        data: user,
        isLoading,
        isError,
    } = useGetUserQuery(userId, {
        skip: !Number.isInteger(userId) || userId <= 0,
    });

    const [updateUser, { isLoading: isSaving }] =
        useUpdateUserMutation();

    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (user) {
            setName(user.name ?? "");
            setUsername(user.username ?? "");
            setMobile(user.mobile ?? "");
            setEmail(user.email ?? "");
        }
    }, [user]);

    function closeModal() {
        router.push("/dashboard");
    }


    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setMessage("");

        const validation = updateUserSchema.safeParse({
            name,
            username,
            mobile,
            email,
            password,
            password_confirmation: passwordConfirmation,
        });

        if (!validation.success) {
            setMessage(validation.error.issues[0].message);
            return;
        }

        try {
            const {
                photo,
                password_confirmation,
                ...validatedData
            } = validation.data;

            await updateUser({
                id: userId,
                ...validatedData,
                password_confirmation: password_confirmation ?? undefined,
            }).unwrap();

            router.push("/dashboard");
        } catch {
            setMessage("ویرایش کاربر انجام نشد. اطلاعات را بررسی کنید.");
        }
    }

    return (
        <div
            dir="rtl"
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    closeModal();
                }
            }}
        >
            <div className="my-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-zinc-900 p-6 text-white shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold">
                            ویرایش کاربر
                        </h2>
                        <p className="mt-1 text-sm text-zinc-400">
                            اطلاعات کاربر را ویرایش کنید.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-lg px-3 py-2 text-xl text-zinc-400 transition hover:bg-white/10 hover:text-white"
                        aria-label="بستن"
                    >
                        ×
                    </button>
                </div>

                {isLoading ? (
                    <p className="py-10 text-center text-zinc-400">
                        در حال دریافت اطلاعات کاربر...
                    </p>
                ) : isError || !user ? (
                    <p className="py-10 text-center text-red-400">
                        دریافت اطلاعات کاربر ناموفق بود.
                    </p>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm text-zinc-300">
                                    نام
                                </label>
                                <input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none transition focus:border-red-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-300">
                                    نام کاربری
                                </label>
                                <input
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none transition focus:border-red-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-300">
                                    شماره موبایل
                                </label>
                                <input
                                    type="tel"
                                    inputMode="numeric"
                                    maxLength={11}
                                    placeholder="09123456789"
                                    value={mobile}
                                    onChange={(e) => setMobile(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none transition focus:border-red-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-300">
                                    ایمیل
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none transition focus:border-red-500"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm text-zinc-300">
                                    رمز عبور جدید
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="برای تغییر رمز عبور وارد کنید"
                                    autoComplete="new-password"
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none transition focus:border-red-500"
                                />
                                <p className="mt-2 text-xs text-zinc-500">
                                    اگر قصد تغییر رمز عبور ندارید، این قسمت را خالی بگذارید.
                                </p>
                            </div>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm text-zinc-300">
                                تکرار رمز عبور جدید
                            </label>

                            <input
                                type="password"
                                value={passwordConfirmation}
                                onChange={(e) => setPasswordConfirmation(e.target.value)}
                                autoComplete="new-password"
                                placeholder="تکرار رمز عبور جدید"
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none transition focus:border-red-500"
                            />
                        </div>


                        {message && (
                            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                                {message}
                            </p>
                        )}

                        <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
                            <button
                                type="button"
                                onClick={closeModal}
                                className="rounded-xl border border-white/10 px-5 py-2.5 text-sm transition hover:bg-white/5"
                            >
                                انصراف
                            </button>

                            <button
                                type="submit"
                                disabled={isSaving}
                                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}