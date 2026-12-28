"use client";

import { useState } from "react";
import { toast } from "react-toastify";

import { createSliderSchema } from "../schemas/slider.schema";
import { useCreateSliderMutation } from "../api/slidersApi";
import { useGetMoviesQuery } from "@/features/movies/api/moviesApi";

import type { Movie } from "@/features/movies/types/movie.types";

export default function CreateSliderView() {
    const [createSlider, { isLoading }] = useCreateSliderMutation();

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

    const {
        data: moviesResponse,
        isLoading: isMoviesLoading,
        isError: isMoviesError,
        isFetching: isMoviesFetching,
    } = useGetMoviesQuery({
        page,
        per_page: 48,
        ...(search.trim() ? { search: search.trim() } : {}),
    });

    const movies = moviesResponse?.data.movies ?? [];
    const pagination = moviesResponse?.data.pagination;

    const [formData, setFormData] = useState({
        title: "",
        subtitle: "",
        movie_id: "",
        position: "0",
        is_active: true,
        starts_at: "",
        ends_at: "",
    });

    const [image, setImage] = useState<File | null>(null);

    const handleChange = (
        event: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        const validation = createSliderSchema.safeParse({
            ...formData,
            movie_id: formData.movie_id,
            position: formData.position,
            image: image ?? undefined,
            starts_at: formData.starts_at || undefined,
            ends_at: formData.ends_at || undefined,
        });

        if (!validation.success) {
            toast.error(validation.error.issues[0]?.message);
            return;
        }

        const data = new FormData();

        data.append("title", validation.data.title);
        data.append("subtitle", validation.data.subtitle ?? "");
        data.append("movie_id", String(validation.data.movie_id));
        data.append("position", String(validation.data.position));
        data.append("is_active", validation.data.is_active ? "1" : "0");

        if (image) {
            data.append("image", image);
        }

        if (formData.starts_at) {
            data.append("starts_at", formData.starts_at);
        }

        if (formData.ends_at) {
            data.append("ends_at", formData.ends_at);
        }

        try {
            const response = await createSlider(data).unwrap();

            toast.success(response.message);

            setFormData({
                title: "",
                subtitle: "",
                movie_id: "",
                position: "0",
                is_active: true,
                starts_at: "",
                ends_at: "",
            });

            setImage(null);
        } catch (error) {
            const message =
                typeof error === "object" &&
                error !== null &&
                "data" in error &&
                typeof error.data === "object" &&
                error.data !== null &&
                "message" in error.data
                    ? String(error.data.message)
                    : "ساخت اسلایدر با خطا مواجه شد.";

            toast.error(message);
        }
    };

    return (
        <section dir="rtl" className="w-full space-y-6 text-white">
            <div>
                <h1 className="text-2xl font-bold">
                    ایجاد اسلایدر
                </h1>

                <p className="mt-2 text-sm text-zinc-400">
                    افزودن اسلایدر جدید به صفحه اصلی مووینما
                </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-7">
                <div className="mb-6 border-b border-white/10 pb-4">
                    <h2 className="font-bold">
                        اطلاعات اسلایدر
                    </h2>

                    <p className="mt-2 text-xs text-zinc-500">
                        اطلاعات و تنظیمات اسلایدر را وارد کنید.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                    <div className="space-y-2">
                        <label className="block text-sm text-zinc-300">
                            عنوان اسلایدر
                        </label>

                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="عنوان اسلایدر را وارد کنید"
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm text-zinc-300">
                            زیرعنوان
                        </label>

                        <input
                            name="subtitle"
                            value={formData.subtitle}
                            onChange={handleChange}
                            placeholder="زیرعنوان اسلایدر را وارد کنید"
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-3">
                        <label className="block text-sm text-zinc-300">
                            انتخاب فیلم مرتبط
                        </label>

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setPage(1);
                            }}
                            placeholder="نام فارسی یا انگلیسی فیلم را جست‌وجو کنید..."
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />

                        <select
                            name="movie_id"
                            value={formData.movie_id}
                            onChange={(event) => {
                                const movie = movies.find(
                                    (item) => item.id === Number(event.target.value)
                                );

                                setFormData((previous) => ({
                                    ...previous,
                                    movie_id: event.target.value,
                                }));

                                setSelectedMovie(movie ?? null);
                            }}
                            disabled={isLoading || isMoviesFetching}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                        >
                            <option value="" className="bg-zinc-900">
                                {isMoviesFetching
                                    ? "در حال دریافت فیلم‌ها..."
                                    : "فیلم موردنظر را انتخاب کنید"}
                            </option>

                            {selectedMovie && !movies.some(
                                (movie) => movie.id === selectedMovie.id
                            ) && (
                                <option
                                    value={selectedMovie.id}
                                    className="bg-zinc-900"
                                >
                                    {selectedMovie.title_fa} - {selectedMovie.title_en}
                                </option>
                            )}

                            {movies.map((movie) => (
                                <option
                                    key={movie.id}
                                    value={movie.id}
                                    className="bg-zinc-900"
                                >
                                    {movie.title_fa} - {movie.title_en}
                                </option>
                            ))}
                        </select>

                        {isMoviesError && (
                            <p className="text-xs text-red-400">
                                دریافت فهرست فیلم‌ها با خطا مواجه شد.
                            </p>
                        )}

                        {!isMoviesFetching && !isMoviesError && movies.length === 0 && (
                            <p className="text-xs text-zinc-500">
                                فیلمی با این مشخصات پیدا نشد.
                            </p>
                        )}

                        {pagination && pagination.last_page > 1 && (
                            <div className="flex items-center justify-between gap-3">
                                <button
                                    type="button"
                                    onClick={() => setPage((previous) => previous - 1)}
                                    disabled={page === 1 || isMoviesFetching}
                                    className="rounded-lg border border-white/10 px-4 py-2 text-xs transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    صفحه قبل
                                </button>

                                <span className="text-xs text-zinc-400">
                                   صفحه {pagination.current_page} از {pagination.last_page}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => setPage((previous) => previous + 1)}
                                    disabled={
                                        page >= pagination.last_page || isMoviesFetching
                                    }
                                    className="rounded-lg border border-white/10 px-4 py-2 text-xs transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    صفحه بعد
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm text-zinc-300">
                            تصویر اسلایدر
                        </label>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            disabled={isLoading}
                            onChange={(event) =>
                                setImage(event.target.files?.[0] ?? null)
                            }
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-[11px] text-sm text-zinc-400 outline-none transition file:ml-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-red-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-red-700 focus:border-red-500 disabled:opacity-50"
                        />

                        <p className="text-xs text-zinc-500">
                            فرمت‌های مجاز: JPG، PNG و WEBP (حداکثر ۴ مگابایت)
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm text-zinc-300">
                            ترتیب نمایش
                        </label>

                        <input
                            name="position"
                            type="number"
                            min="0"
                            value={formData.position}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm text-zinc-300">
                            زمان شروع نمایش
                        </label>

                        <input
                            name="starts_at"
                            type="datetime-local"
                            value={formData.starts_at}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-400 outline-none transition focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm text-zinc-300">
                            زمان پایان نمایش
                        </label>

                        <input
                            name="ends_at"
                            type="datetime-local"
                            value={formData.ends_at}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-400 outline-none transition focus:border-red-500 disabled:opacity-50"
                        />
                    </div>

                    <div className="flex items-center sm:col-span-2">
                        <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-300">
                            <input
                                type="checkbox"
                                checked={formData.is_active}
                                disabled={isLoading}
                                onChange={(event) =>
                                    setFormData((previous) => ({
                                        ...previous,
                                        is_active: event.target.checked,
                                    }))
                                }
                                className="h-4 w-4 cursor-pointer accent-red-600"
                            />

                            اسلایدر فعال باشد
                        </label>
                    </div>

                    <div className="flex flex-col justify-end gap-3 sm:col-span-2 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => {
                                setFormData({
                                    title: "",
                                    subtitle: "",
                                    movie_id: "",
                                    position: "0",
                                    is_active: true,
                                    starts_at: "",
                                    ends_at: "",
                                });

                                setImage(null);
                            }}
                            disabled={isLoading}
                            className="rounded-xl border border-white/10 px-5 py-3 text-sm transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            پاک کردن فرم
                        </button>

                        <button
                            type="submit"
                            disabled={isLoading || isMoviesLoading || isMoviesError}
                            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoading
                                ? "در حال ثبت..."
                                : "ثبت اسلایدر"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
