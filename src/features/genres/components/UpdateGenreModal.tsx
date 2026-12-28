"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
    useGetGenreQuery,
    useUpdateGenreMutation,
} from "@/features/genres/api/genresApi";

import { updateGenreSchema } from "@/features/genres/schemas/genre.schema";
import type { Genre } from "@/features/genres/types/genre.types";

type Props = {
    genreId: number;
};

function getErrorMessage(error: unknown): string {
    if (
        typeof error === "object" &&
        error !== null &&
        "data" in error
    ) {
        const data = error.data;

        if (typeof data === "object" && data !== null) {
            if (
                "errors" in data &&
                typeof data.errors === "object" &&
                data.errors !== null
            ) {
                const firstError = Object.values(data.errors).find(
                    (value) => Array.isArray(value) && typeof value[0] === "string"
                );

                if (Array.isArray(firstError)) {
                    return firstError[0] as string;
                }
            }

            if ("message" in data && typeof data.message === "string") {
                return data.message;
            }
        }
    }

    return "ویرایش ژانر انجام نشد. دوباره تلاش کنید.";
}

export default function UpdateGenreModal({ genreId }: Props) {
    const router = useRouter();

    const {
        data: genre,
        isLoading,
        isError,
        error,
    } = useGetGenreQuery(genreId, {
        skip: !Number.isInteger(genreId) || genreId <= 0,
    });

    function closeModal() {
        router.push("/dashboard");
    }

    if (!Number.isInteger(genreId) || genreId <= 0) {
        return (
            <ModalShell onClose={closeModal}>
                <p className="text-red-400">شناسه ژانر معتبر نیست.</p>
            </ModalShell>
        );
    }

    if (isLoading) {
        return (
            <ModalShell onClose={closeModal}>
                <p className="text-center text-zinc-300">
                    در حال دریافت اطلاعات ژانر...
                </p>
            </ModalShell>
        );
    }

    if (isError || !genre) {
        return (
            <ModalShell onClose={closeModal}>
                <div className="space-y-4">
                    <p className="text-red-400">
                        {getErrorMessage(error)}
                    </p>

                    <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-xl border border-zinc-700 px-5 py-2 text-sm text-zinc-300 hover:bg-zinc-800"
                    >
                        بازگشت
                    </button>
                </div>
            </ModalShell>
        );
    }

    return (
        <ModalShell onClose={closeModal}>
            <UpdateGenreForm
                key={genre.id}
                genre={genre}
                onClose={closeModal}
            />
        </ModalShell>
    );
}

function ModalShell({
                        children,
                        onClose,
                    }: {
    children: React.ReactNode;
    onClose: () => void;
}) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4"
            dir="rtl"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="relative my-auto w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl md:p-7">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="بستن پنجره"
                    className="absolute left-5 top-5 text-2xl text-zinc-500 transition hover:text-white"
                >
                    ×
                </button>

                {children}
            </div>
        </div>
    );
}

function UpdateGenreForm({
                             genre,
                             onClose,
                         }: {
    genre: Genre;
    onClose: () => void;
}) {
    const [updateGenre, { isLoading: isSaving }] =
        useUpdateGenreMutation();

    const [nameFa, setNameFa] = useState(genre.name_fa);
    const [nameEn, setNameEn] = useState(genre.name_en ?? "");
    const [slug, setSlug] = useState(genre.slug);
    const [description, setDescription] = useState(
        genre.description ?? ""
    );
    const [isActive, setIsActive] = useState(genre.is_active);
    const [sortOrder, setSortOrder] = useState(
        String(genre.sort_order)
    );

    const [message, setMessage] = useState("");

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();
        setMessage("");

        const validation = updateGenreSchema.safeParse({
            name_fa: nameFa,
            name_en: nameEn.trim() || null,
            slug,
            description: description.trim() || null,
            is_active: isActive,
            sort_order: Number(sortOrder),
        });

        if (!validation.success) {
            setMessage(
                validation.error.issues[0]?.message ??
                "اطلاعات واردشده معتبر نیست."
            );
            return;
        }

        try {
            await updateGenre({
                id: genre.id,
                ...validation.data,
            }).unwrap();

            onClose();
        } catch (error) {
            setMessage(getErrorMessage(error));
        }
    }

    return (
        <div className="space-y-6 text-white">
            {/* Header */}
            <div className="border-b border-white/10 pb-4 pl-8">
                <h2 className="text-2xl font-bold">
                    ویرایش ژانر
                </h2>

                <p className="mt-2 text-sm text-zinc-400">
                    اطلاعات ژانر «{genre.name_fa}» را ویرایش کنید.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                        <label
                            htmlFor="genre-name-fa"
                            className="block text-sm text-zinc-300"
                        >
                            نام فارسی *
                        </label>

                        <input
                            id="genre-name-fa"
                            type="text"
                            value={nameFa}
                            onChange={(event) => setNameFa(event.target.value)}
                            maxLength={255}
                            required
                            disabled={isSaving}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="genre-name-en"
                            className="block text-sm text-zinc-300"
                        >
                            نام انگلیسی
                        </label>

                        <input
                            id="genre-name-en"
                            type="text"
                            value={nameEn}
                            onChange={(event) => setNameEn(event.target.value)}
                            maxLength={255}
                            dir="ltr"
                            disabled={isSaving}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-left text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="genre-slug"
                            className="block text-sm text-zinc-300"
                        >
                            Slug *
                        </label>

                        <input
                            id="genre-slug"
                            type="text"
                            value={slug}
                            onChange={(event) => setSlug(event.target.value)}
                            maxLength={255}
                            required
                            dir="ltr"
                            disabled={isSaving}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-left text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="genre-sort-order"
                            className="block text-sm text-zinc-300"
                        >
                            ترتیب نمایش
                        </label>

                        <input
                            id="genre-sort-order"
                            type="number"
                            min="0"
                            step="1"
                            value={sortOrder}
                            onChange={(event) => setSortOrder(event.target.value)}
                            disabled={isSaving}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label
                        htmlFor="genre-description"
                        className="block text-sm text-zinc-300"
                    >
                        توضیحات
                    </label>

                    <textarea
                        id="genre-description"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        rows={4}
                        disabled={isSaving}
                        className="w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                    />
                </div>

                <div className="flex items-center">
                    <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-300">
                        <input
                            type="checkbox"
                            checked={isActive}
                            onChange={(event) => setIsActive(event.target.checked)}
                            disabled={isSaving}
                            className="h-4 w-4 accent-red-600"
                        />

                        ژانر فعال باشد
                    </label>
                </div>

                {message && (
                    <div
                        role="alert"
                        className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                    >
                        {message}
                    </div>
                )}

                <div className="flex flex-col justify-end gap-3 border-t border-white/10 pt-5 sm:flex-row">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSaving}
                        className="rounded-xl border border-white/10 px-5 py-3 text-sm text-zinc-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        انصراف
                    </button>

                    <button
                        type="submit"
                        disabled={isSaving}
                        className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}
                    </button>
                </div>
            </form>
        </div>
    );
}