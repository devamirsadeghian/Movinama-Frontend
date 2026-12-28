"use client";

import { useContext, useState } from "react";
import type { FormEvent } from "react";

import { TabContext } from "@/context/TabContext";
import { useCreateGenreMutation } from "@/features/genres/api/genresApi";
import { createGenreSchema } from "@/features/genres/schemas/genre.schema";

const initialForm = {
    name_fa: "",
    name_en: "",
    slug: "",
    description: "",
    is_active: true,
    sort_order: "0",
};

function getErrorMessage(error: unknown): string {
    if (typeof error !== "object" || error === null || !("data" in error)) {
        return "ایجاد ژانر انجام نشد. دوباره تلاش کنید.";
    }

    const data = error.data;

    if (typeof data !== "object" || data === null) {
        return "ایجاد ژانر انجام نشد. دوباره تلاش کنید.";
    }

    if ("message" in data && typeof data.message === "string") {
        if ("errors" in data && typeof data.errors === "object" && data.errors !== null) {
            const errors = Object.values(data.errors);
            const firstError = errors.find(
                (value) => Array.isArray(value) && typeof value[0] === "string"
            );

            if (Array.isArray(firstError)) {
                return firstError[0] as string;
            }
        }

        return data.message;
    }

    return "ایجاد ژانر انجام نشد. دوباره تلاش کنید.";
}

export default function CreateGenreView() {
    const { handlePageNumber } = useContext(TabContext);

    const [createGenre, { isLoading }] = useCreateGenreMutation();

    const [form, setForm] = useState(initialForm);
    const [message, setMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    function handleChange(
        event: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement
        >
    ) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    function handleActiveChange(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        setForm((previous) => ({
            ...previous,
            is_active: event.target.checked,
        }));
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setMessage("");
        setSuccessMessage("");

        const validation = createGenreSchema.safeParse({
            name_fa: form.name_fa,
            name_en: form.name_en.trim() || null,
            slug: form.slug,
            description: form.description.trim() || null,
            is_active: form.is_active,
            sort_order: Number(form.sort_order),
        });

        if (!validation.success) {
            setMessage(validation.error.issues[0]?.message ?? "اطلاعات واردشده معتبر نیست.");
            return;
        }

        try {
            await createGenre(validation.data).unwrap();

            setForm(initialForm);
            setSuccessMessage("ژانر با موفقیت ایجاد شد.");

            handlePageNumber({} as React.SyntheticEvent, 8);
        } catch (error) {
            setMessage(getErrorMessage(error));
        }
    }

    return (
        <section dir="rtl" className="w-full space-y-6 text-white">
            <div>
                <h1 className="text-2xl font-bold">
                    ایجاد ژانر جدید
                </h1>

                <p className="mt-2 text-sm text-zinc-400">
                    افزودن ژانر جدید به سامانه مووینما
                </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-7">
                <div className="mb-6 border-b border-white/10 pb-4">
                    <h2 className="font-bold">
                        اطلاعات ژانر
                    </h2>

                    <p className="mt-2 text-xs text-zinc-500">
                        اطلاعات اولیه ژانر را وارد کنید.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                    <div className="space-y-2">
                        <label
                            htmlFor="name_fa"
                            className="block text-sm text-zinc-300"
                        >
                            نام فارسی ژانر *
                        </label>

                        <input
                            id="name_fa"
                            name="name_fa"
                            type="text"
                            value={form.name_fa}
                            onChange={handleChange}
                            maxLength={255}
                            required
                            placeholder="مثلاً اکشن"
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="name_en"
                            className="block text-sm text-zinc-300"
                        >
                            نام انگلیسی
                        </label>

                        <input
                            id="name_en"
                            name="name_en"
                            type="text"
                            value={form.name_en}
                            onChange={handleChange}
                            maxLength={255}
                            dir="ltr"
                            placeholder="Action"
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-left text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="slug"
                            className="block text-sm text-zinc-300"
                        >
                            Slug *
                        </label>

                        <input
                            id="slug"
                            name="slug"
                            type="text"
                            value={form.slug}
                            onChange={handleChange}
                            maxLength={255}
                            required
                            dir="ltr"
                            placeholder="action"
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-left text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />

                        <p className="text-xs text-zinc-500">
                            آدرس انگلیسی ژانر در سایت
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="sort_order"
                            className="block text-sm text-zinc-300"
                        >
                            ترتیب نمایش
                        </label>

                        <input
                            id="sort_order"
                            name="sort_order"
                            type="number"
                            min="0"
                            step="1"
                            value={form.sort_order}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                        <label
                            htmlFor="description"
                            className="block text-sm text-zinc-300"
                        >
                            توضیحات
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows={4}
                            disabled={isLoading}
                            placeholder="توضیح کوتاهی درباره این ژانر بنویسید..."
                            className="w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="flex items-center sm:col-span-2">
                        <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-300">
                            <input
                                type="checkbox"
                                checked={form.is_active}
                                onChange={handleActiveChange}
                                disabled={isLoading}
                                className="h-4 w-4 accent-red-600"
                            />

                            ژانر فعال باشد
                        </label>
                    </div>

                    {message && (
                        <div
                            role="alert"
                            className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400 sm:col-span-2"
                        >
                            {message}
                        </div>
                    )}

                    {successMessage && (
                        <div
                            role="status"
                            className="rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400 sm:col-span-2"
                        >
                            {successMessage}
                        </div>
                    )}

                    <div className="flex flex-col justify-end gap-3 sm:col-span-2 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => setForm(initialForm)}
                            disabled={isLoading}
                            className="rounded-xl border border-white/10 px-5 py-3 text-sm transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            پاک کردن فرم
                        </button>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoading ? "در حال ایجاد..." : "ایجاد ژانر"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
