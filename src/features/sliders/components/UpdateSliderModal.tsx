
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

import {
    useGetSliderQuery,
    useUpdateSliderMutation,
} from "@/features/sliders/api/slidersApi";

import { updateSliderSchema } from "@/features/sliders/schemas/slider.schema";

type Props = {
    sliderId: number;
};

function getErrorMessage(error: unknown): string {
    if (typeof error === "object" && error !== null && "data" in error) {
        const data = error.data;

        if (typeof data === "object" && data !== null) {
            if ("errors" in data && typeof data.errors === "object" && data.errors !== null) {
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

    return "ویرایش اسلایدر انجام نشد. دوباره تلاش کنید.";
}

export default function UpdateSliderModal({ sliderId }: Props) {
    const router = useRouter();

    const {
        data: response,
        isLoading,
        isError,
        error,
    } = useGetSliderQuery(sliderId);

    const slider = response?.data.slider;

    const [updateSlider, { isLoading: isSaving }] =
        useUpdateSliderMutation();

    const [title, setTitle] = useState("");
    const [subtitle, setSubtitle] = useState("");
    const [movieId, setMovieId] = useState("");
    const [position, setPosition] = useState("0");
    const [isActive, setIsActive] = useState(true);
    const [startsAt, setStartsAt] = useState("");
    const [endsAt, setEndsAt] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [message, setMessage] = useState("");

    // پر کردن فرم بعد از دریافت اطلاعات اسلایدر
    useEffect(() => {
        if (!slider) return;

        setTitle(slider.title);
        setSubtitle(slider.subtitle ?? "");
        setMovieId(String(slider.movie_id ?? ""));
        setPosition(String(slider.position));
        setIsActive(slider.is_active);
        setStartsAt(slider.starts_at?.slice(0, 16) ?? "");
        setEndsAt(slider.ends_at?.slice(0, 16) ?? "");
    }, [slider]);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setMessage("");

        const validation = updateSliderSchema.safeParse({
            title,
            subtitle: subtitle.trim() || null,
            movie_id: movieId,
            position,
            is_active: isActive,
            starts_at: startsAt || undefined,
            ends_at: endsAt || undefined,
            image: image ?? undefined,
        });

        if (!validation.success) {
            setMessage(
                validation.error.issues[0]?.message ??
                "اطلاعات واردشده معتبر نیست."
            );
            return;
        }

        const formData = new FormData();

        formData.append("title", title);
        formData.append("subtitle", subtitle);
        formData.append("movie_id", movieId);
        formData.append("position", position);
        formData.append("is_active", String(isActive));
        formData.append("starts_at", startsAt);
        formData.append("ends_at", endsAt);

        if (image) {
            formData.append("image", image);
        }

        try {
            await updateSlider({
                id: sliderId,
                body: formData,
            }).unwrap();

            router.back();
        } catch (error) {
            setMessage(getErrorMessage(error));
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            dir="rtl"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !isSaving) {
                    router.back();
                }
            }}
        >
            <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950 p-5 shadow-2xl sm:p-7">

                {/* Close Button */}
                <button
                    type="button"
                    onClick={() => router.back()}
                    disabled={isSaving}
                    aria-label="بستن پنجره"
                    className="absolute left-5 top-5 text-2xl text-zinc-500 transition hover:text-white disabled:opacity-50"
                >
                    ×
                </button>

                {/* Loading */}
                {isLoading && (
                    <p className="py-10 text-center text-sm text-zinc-300">
                        در حال دریافت اطلاعات اسلایدر...
                    </p>
                )}

                {/* Error */}
                {isError && (
                    <div className="space-y-4 py-6">
                        <p className="text-sm text-red-400">
                            {getErrorMessage(error)}
                        </p>

                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="rounded-xl border border-white/10 px-5 py-3 text-sm text-zinc-300 transition hover:bg-white/5"
                        >
                            بازگشت
                        </button>
                    </div>
                )}

                {/* Form */}
                {slider && !isLoading && (
                    <div className="space-y-6 text-white">

                        <div className="border-b border-white/10 pb-4 pl-8">
                            <h2 className="text-2xl font-bold">
                                ویرایش اسلایدر
                            </h2>

                            <p className="mt-2 text-sm text-zinc-400">
                                اطلاعات اسلایدر «{slider.title}» را ویرایش کنید.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                        >
                            <div className="space-y-2">
                                <label htmlFor="slider-title" className="block text-sm text-zinc-300">
                                    عنوان *
                                </label>

                                <input
                                    id="slider-title"
                                    type="text"
                                    value={title}
                                    onChange={(event) => setTitle(event.target.value)}
                                    required
                                    disabled={isSaving}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="slider-subtitle" className="block text-sm text-zinc-300">
                                    زیرعنوان
                                </label>

                                <input
                                    id="slider-subtitle"
                                    type="text"
                                    value={subtitle}
                                    onChange={(event) => setSubtitle(event.target.value)}
                                    disabled={isSaving}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="slider-movie" className="block text-sm text-zinc-300">
                                    شناسه فیلم *
                                </label>

                                <input
                                    id="slider-movie"
                                    type="number"
                                    min="1"
                                    value={movieId}
                                    onChange={(event) => setMovieId(event.target.value)}
                                    required
                                    disabled={isSaving}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="slider-position" className="block text-sm text-zinc-300">
                                    ترتیب نمایش
                                </label>

                                <input
                                    id="slider-position"
                                    type="number"
                                    min="0"
                                    value={position}
                                    onChange={(event) => setPosition(event.target.value)}
                                    disabled={isSaving}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="slider-starts-at" className="block text-sm text-zinc-300">
                                    تاریخ شروع
                                </label>

                                <input
                                    id="slider-starts-at"
                                    type="datetime-local"
                                    value={startsAt}
                                    onChange={(event) => setStartsAt(event.target.value)}
                                    disabled={isSaving}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="slider-ends-at" className="block text-sm text-zinc-300">
                                    تاریخ پایان
                                </label>

                                <input
                                    id="slider-ends-at"
                                    type="datetime-local"
                                    value={endsAt}
                                    onChange={(event) => setEndsAt(event.target.value)}
                                    disabled={isSaving}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                                />
                            </div>

                            <div className="space-y-3 sm:col-span-2">
                                <label htmlFor="slider-image" className="block text-sm text-zinc-300">
                                    تصویر اسلایدر
                                </label>

                                <img
                                    src={slider.image}
                                    alt={slider.title}
                                    className="h-40 w-full rounded-xl border border-white/10 object-cover sm:w-64"
                                />

                                <input
                                    id="slider-image"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={(event) => setImage(event.target.files?.[0] ?? null)}
                                    disabled={isSaving}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-300 file:ml-4 file:rounded-lg file:border-0 file:bg-red-600 file:px-4 file:py-2 file:text-white hover:file:bg-red-700 disabled:opacity-50"
                                />

                                <p className="text-xs text-zinc-500">
                                    در صورت انتخاب تصویر جدید، تصویر قبلی جایگزین می‌شود.
                                </p>
                            </div>

                            <div className="flex items-center sm:col-span-2">
                                <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-300">
                                    <input
                                        type="checkbox"
                                        checked={isActive}
                                        onChange={(event) => setIsActive(event.target.checked)}
                                        disabled={isSaving}
                                        className="h-4 w-4 accent-red-600"
                                    />

                                    اسلایدر فعال باشد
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

                            <div className="flex flex-col justify-end gap-3 border-t border-white/10 pt-5 sm:col-span-2 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={() => router.back()}
                                    disabled={isSaving}
                                    className="rounded-xl border border-white/10 px-5 py-3 text-sm text-zinc-300 transition hover:bg-white/5 disabled:opacity-50"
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
                )}
            </div>
        </div>
    );
}
