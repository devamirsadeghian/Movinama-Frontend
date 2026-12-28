"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import {
    useGetMovieQuery,
    useUpdateMovieMutation,
} from "../api/moviesApi";

import { movieSchema } from "../schemas/movie.schema";
import type { MovieFormData } from "../schemas/movie.schema";
import type { MovieStatus } from "../types/movie.types";

import { useGetGenresQuery } from "@/features/genres/api/genresApi";

const initialFormData: MovieFormData = {
    title_fa: "",
    title_en: "",
    slug: "",
    description: "",
    poster: null,
    backdrop: null,
    trailer_url: "",
    video_url: "",
    release_year: null,
    duration: null,
    imdb_id: null,
    imdb_rating: null,
    age_rating: null,
    status: "draft",
    is_featured: false,
    director: "",
    actors: [],
    genre_ids: [],
};

export default function EditMovieModal() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const id = Number(searchParams.get("id"));
    const isValidId = Number.isInteger(id) && id > 0;

    const {
        data: movieResponse,
        isLoading: isLoadingMovie,
        isError: isMovieError,
    } = useGetMovieQuery(id, { skip: !isValidId });

    const { data: genresData } = useGetGenresQuery({});

    const [updateMovie, { isLoading }] = useUpdateMovieMutation();

    const [formData, setFormData] =
        useState<MovieFormData>(initialFormData);

    const [trailerFile, setTrailerFile] = useState<File | null>(null);
    const [videoFile, setVideoFile] = useState<File | null>(null);

    const [actorInput, setActorInput] = useState("");
    const [genreSearch, setGenreSearch] = useState("");

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [serverError, setServerError] = useState("");

    const movie = movieResponse?.data.movie;
    const genres = genresData?.genres ?? [];

    useEffect(() => {
        if (!movie) return;

        setFormData({
            title_fa: movie.title_fa,
            title_en: movie.title_en,
            slug: movie.slug,
            description: movie.description ?? "",
            poster: null,
            backdrop: null,
            trailer_url: movie.trailer_url ?? "",
            video_url: movie.video_url ?? "",
            release_year: movie.release_year,
            duration: movie.duration,
            imdb_id: movie.imdb.id,
            imdb_rating: movie.imdb.rating
                ? Number(movie.imdb.rating)
                : null,
            age_rating: movie.age_rating,
            status: movie.status,
            is_featured: movie.is_featured,
            director: movie.director?.name ?? "",
            actors: movie.actors.map((actor) => actor.name),
            genre_ids: movie.genres.map((genre) => genre.id),
        });
    }, [movie]);

    function handleChange<K extends keyof MovieFormData>(
        field: K,
        value: MovieFormData[K]
    ) {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    function addActor() {
        const name = actorInput.trim();

        if (!name) return;

        const exists = formData.actors.some(
            (actor) => actor.toLowerCase() === name.toLowerCase()
        );

        if (exists) {
            setActorInput("");
            return;
        }

        handleChange("actors", [...formData.actors, name]);
        setActorInput("");
    }

    function removeActor(name: string) {
        handleChange(
            "actors",
            formData.actors.filter((actor) => actor !== name)
        );
    }

    function createFormData(data: MovieFormData): FormData {
        const body = new FormData();

        body.append("title_fa", data.title_fa);
        body.append("title_en", data.title_en);
        body.append("slug", data.slug);
        body.append("description", data.description ?? "");

        body.append("release_year", data.release_year?.toString() ?? "");
        body.append("duration", data.duration?.toString() ?? "");

        body.append("imdb_id", data.imdb_id ?? "");
        body.append("imdb_rating", data.imdb_rating?.toString() ?? "");
        body.append("age_rating", data.age_rating ?? "");

        body.append("status", data.status);
        body.append("is_featured", data.is_featured ? "1" : "0");
        body.append("director", data.director ?? "");

        if (data.poster instanceof File) {
            body.append("poster", data.poster);
        }

        if (data.backdrop instanceof File) {
            body.append("backdrop", data.backdrop);
        }

        if (trailerFile) {
            body.append("trailer_url", trailerFile);
        }

        if (videoFile) {
            body.append("video_url", videoFile);
        }

        // آرایه‌ها را حتی در حالت خالی ارسال می‌کنیم
        data.actors.forEach((actor, index) => {
            body.append(`actors[${index}]`, actor);
        });

        data.genre_ids.forEach((genreId, index) => {
            body.append(`genre_ids[${index}]`, genreId.toString());
        });

        return body;
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setErrors({});
        setServerError("");

        if (trailerFile && trailerFile.size > 100 * 1024 * 1024) {
            setErrors({
                trailer_url: "حجم تریلر نباید بیشتر از ۱۰۰ مگابایت باشد.",
            });
            return;
        }

        if (videoFile && videoFile.size > 500 * 1024 * 1024) {
            setErrors({
                video_url: "حجم ویدئو نباید بیشتر از ۵۰۰ مگابایت باشد.",
            });
            return;
        }

        const validation = movieSchema.safeParse(formData);

        if (!validation.success) {
            const validationErrors: Record<string, string> = {};

            validation.error.issues.forEach((issue) => {
                const field = String(issue.path[0]);

                if (!validationErrors[field]) {
                    validationErrors[field] = issue.message;
                }
            });

            setErrors(validationErrors);
            return;
        }

        try {
            await updateMovie({
                id,
                body: createFormData(validation.data),
            }).unwrap();

            alert("اطلاعات فیلم با موفقیت ویرایش شد.");
            router.push("/dashboard");
        } catch (error: unknown) {
            if (
                typeof error === "object" &&
                error !== null &&
                "data" in error
            ) {
                const responseData = error.data;

                if (
                    typeof responseData === "object" &&
                    responseData !== null
                ) {
                    const response = responseData as Record<string, unknown>;

                    if (
                        typeof response.errors === "object" &&
                        response.errors !== null
                    ) {
                        const backendErrors = response.errors as Record<
                            string,
                            unknown
                        >;

                        const validationErrors: Record<string, string> = {};

                        Object.entries(backendErrors).forEach(
                            ([field, messages]) => {
                                if (
                                    Array.isArray(messages) &&
                                    messages.length > 0
                                ) {
                                    validationErrors[field] = String(messages[0]);
                                }
                            }
                        );

                        setErrors(validationErrors);
                        setServerError("لطفاً خطاهای فرم را برطرف کن.");
                        return;
                    }

                    if (typeof response.message === "string") {
                        setServerError(response.message);
                        return;
                    }
                }
            }

            setServerError("ویرایش فیلم با خطا مواجه شد.");
        }
    }

    if (!isValidId) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
                <div className="rounded-xl bg-zinc-900 p-6 text-white">
                    شناسه فیلم معتبر نیست.
                    <button
                        onClick={() => router.push("/dashboard/movie")}
                        className="mt-4 block rounded-lg bg-red-600 px-4 py-2"
                    >
                        بازگشت
                    </button>
                </div>
            </div>
        );
    }

    if (isLoadingMovie) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
                <p className="text-white">در حال دریافت اطلاعات فیلم...</p>
            </div>
        );
    }

    if (isMovieError || !movie) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
                <div className="rounded-xl bg-zinc-900 p-6 text-white">
                    دریافت اطلاعات فیلم با خطا مواجه شد.
                    <button
                        onClick={() => router.push("/dashboard/movie")}
                        className="mt-4 block rounded-lg bg-red-600 px-4 py-2"
                    >
                        بازگشت به لیست فیلم‌ها
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div
            dir="rtl"
            className="fixed inset-0 z-50 overflow-y-auto bg-black/80 p-3 sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !isLoading) {
                    router.push("/dashboard/movie");
                }
            }}
        >
            <div className="mx-auto my-6 w-full max-w-5xl rounded-2xl border border-white/10 bg-zinc-950 p-5 text-white shadow-2xl sm:p-8">
                <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                        <h1 className="text-xl font-bold">ویرایش فیلم</h1>
                        <p className="mt-2 text-sm text-zinc-400">
                            اطلاعات فیلم را ویرایش کن.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => router.push("/dashboard/movie")}
                        disabled={isLoading}
                        className="rounded-lg px-3 py-2 text-xl text-zinc-400 hover:bg-white/10 hover:text-white"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {[
                            { label: "عنوان فارسی", field: "title_fa" as const },
                            { label: "عنوان انگلیسی", field: "title_en" as const },
                            { label: "اسلاگ", field: "slug" as const },
                        ].map((item) => (
                            <div key={item.field} className="space-y-2">
                                <label className="text-sm text-zinc-300">
                                    {item.label}
                                </label>
                                <input
                                    value={formData[item.field]}
                                    onChange={(event) =>
                                        handleChange(item.field, event.target.value)
                                    }
                                    disabled={isLoading}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-red-500"
                                />
                                {errors[item.field] && (
                                    <p className="text-xs text-red-400">
                                        {errors[item.field]}
                                    </p>
                                )}
                            </div>
                        ))}

                        <div className="space-y-2">
                            <label className="text-sm text-zinc-300">
                                سال انتشار
                            </label>
                            <input
                                type="number"
                                value={formData.release_year ?? ""}
                                onChange={(event) =>
                                    handleChange(
                                        "release_year",
                                        event.target.value
                                            ? Number(event.target.value)
                                            : null
                                    )
                                }
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-zinc-300">
                                مدت زمان (دقیقه)
                            </label>
                            <input
                                type="number"
                                value={formData.duration ?? ""}
                                onChange={(event) =>
                                    handleChange(
                                        "duration",
                                        event.target.value
                                            ? Number(event.target.value)
                                            : null
                                    )
                                }
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-zinc-300">
                                رده سنی
                            </label>
                            <input
                                value={formData.age_rating ?? ""}
                                onChange={(event) =>
                                    handleChange("age_rating", event.target.value || null)
                                }
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                            />
                        </div>
                    </section>

                    <section className="space-y-2">
                        <label className="text-sm text-zinc-300">توضیحات</label>
                        <textarea
                            rows={4}
                            value={formData.description ?? ""}
                            onChange={(event) =>
                                handleChange("description", event.target.value)
                            }
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                        />
                    </section>

                    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm text-zinc-300">شناسه IMDb</label>
                            <input
                                value={formData.imdb_id ?? ""}
                                onChange={(event) =>
                                    handleChange("imdb_id", event.target.value || null)
                                }
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-zinc-300">امتیاز IMDb</label>
                            <input
                                type="number"
                                min="0"
                                max="10"
                                step="0.1"
                                value={formData.imdb_rating ?? ""}
                                onChange={(event) =>
                                    handleChange(
                                        "imdb_rating",
                                        event.target.value
                                            ? Number(event.target.value)
                                            : null
                                    )
                                }
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                            />
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="font-bold">تصاویر فیلم</h2>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-sm text-zinc-300">پوستر فعلی</label>
                                {movie.poster && (
                                    <img
                                        src={movie.poster}
                                        alt={movie.title_fa}
                                        className="h-48 rounded-lg object-contain"
                                    />
                                )}
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={(event) =>
                                        handleChange(
                                            "poster",
                                            event.target.files?.[0] ?? null
                                        )
                                    }
                                    className="w-full text-sm text-zinc-400"
                                />
                                {errors.poster && (
                                    <p className="text-xs text-red-400">{errors.poster}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-zinc-300">بک‌دراپ فعلی</label>
                                {movie.backdrop && (
                                    <img
                                        src={movie.backdrop}
                                        alt={movie.title_fa}
                                        className="h-48 w-full rounded-lg object-cover"
                                    />
                                )}
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={(event) =>
                                        handleChange(
                                            "backdrop",
                                            event.target.files?.[0] ?? null
                                        )
                                    }
                                    className="w-full text-sm text-zinc-400"
                                />
                                {errors.backdrop && (
                                    <p className="text-xs text-red-400">{errors.backdrop}</p>
                                )}
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="font-bold">فایل‌های ویدئویی</h2>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-sm text-zinc-300">تریلر فعلی</label>
                                {movie.trailer_url && (
                                    <a
                                        href={movie.trailer_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block text-sm text-red-400 underline"
                                    >
                                        مشاهده تریلر فعلی
                                    </a>
                                )}
                                <input
                                    type="file"
                                    accept="video/mp4,video/webm"
                                    onChange={(event) =>
                                        setTrailerFile(event.target.files?.[0] ?? null)
                                    }
                                    className="w-full text-sm text-zinc-400"
                                />
                                {errors.trailer_url && (
                                    <p className="text-xs text-red-400">
                                        {errors.trailer_url}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-zinc-300">
                                    ویدئوی فعلی
                                </label>
                                {movie.video_url && (
                                    <a
                                        href={movie.video_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block text-sm text-red-400 underline"
                                    >
                                        مشاهده ویدئوی فعلی
                                    </a>
                                )}
                                <input
                                    type="file"
                                    accept="video/mp4,video/webm"
                                    onChange={(event) =>
                                        setVideoFile(event.target.files?.[0] ?? null)
                                    }
                                    className="w-full text-sm text-zinc-400"
                                />
                                {errors.video_url && (
                                    <p className="text-xs text-red-400">
                                        {errors.video_url}
                                    </p>
                                )}
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="font-bold">عوامل فیلم</h2>

                        <div className="space-y-2">
                            <label className="text-sm text-zinc-300">کارگردان</label>
                            <input
                                value={formData.director ?? ""}
                                onChange={(event) =>
                                    handleChange("director", event.target.value)
                                }
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-zinc-300">بازیگران</label>
                            <div className="flex gap-2">
                                <input
                                    value={actorInput}
                                    onChange={(event) => setActorInput(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter") {
                                            event.preventDefault();
                                            addActor();
                                        }
                                    }}
                                    placeholder="نام بازیگر"
                                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                                />
                                <button
                                    type="button"
                                    onClick={addActor}
                                    className="rounded-xl bg-red-600 px-4"
                                >
                                    افزودن
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {formData.actors.map((actor) => (
                                    <span
                                        key={actor}
                                        className="flex items-center gap-2 rounded-lg bg-zinc-800 px-3 py-2 text-sm"
                                    >
                                        {actor}
                                        <button
                                            type="button"
                                            onClick={() => removeActor(actor)}
                                            className="text-red-400"
                                        >
                                            ×
                                        </button>
                                    </span>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="space-y-3">
                        <h2 className="font-bold">ژانرها</h2>

                        <input
                            value={genreSearch}
                            onChange={(event) => setGenreSearch(event.target.value)}
                            placeholder="جست‌وجوی ژانر"
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                        />

                        <div className="max-h-52 space-y-3 overflow-y-auto rounded-xl border border-white/10 p-4">
                            {genres
                                .filter((genre) =>
                                    genre.name_fa.includes(genreSearch.trim())
                                )
                                .map((genre) => (
                                    <label
                                        key={genre.id}
                                        className="flex items-center gap-3 text-sm text-zinc-300"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={formData.genre_ids.includes(genre.id)}
                                            onChange={(event) => {
                                                const selected = event.target.checked
                                                    ? [...formData.genre_ids, genre.id]
                                                    : formData.genre_ids.filter(
                                                        (genreId) => genreId !== genre.id
                                                    );

                                                handleChange("genre_ids", selected);
                                            }}
                                            className="accent-red-600"
                                        />
                                        {genre.name_fa}
                                    </label>
                                ))}
                        </div>
                    </section>

                    <section className="space-y-4">
                        <label className="flex items-center gap-3 text-sm">
                            <input
                                type="checkbox"
                                checked={formData.is_featured}
                                onChange={(event) =>
                                    handleChange("is_featured", event.target.checked)
                                }
                                className="accent-red-600"
                            />
                            فیلم ویژه
                        </label>

                        <div className="space-y-2">
                            <label className="text-sm text-zinc-300">وضعیت فیلم</label>
                            <select
                                value={formData.status}
                                onChange={(event) =>
                                    handleChange(
                                        "status",
                                        event.target.value as MovieStatus
                                    )
                                }
                                className="rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                            >
                                <option value="draft">پیش‌نویس</option>
                                <option value="published">منتشر شده</option>
                                <option value="archived">بایگانی شده</option>
                            </select>
                        </div>
                    </section>

                    {serverError && (
                        <p className="rounded-xl bg-red-500/10 p-4 text-sm text-red-400">
                            {serverError}
                        </p>
                    )}

                    <div className="flex flex-col justify-end gap-3 border-t border-white/10 pt-5 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => router.push("/dashboard/movie")}
                            disabled={isLoading}
                            className="rounded-xl border border-white/10 px-5 py-3 text-sm"
                        >
                            انصراف
                        </button>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold disabled:opacity-50"
                        >
                            {isLoading ? "در حال ذخیره..." : "ذخیره تغییرات"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}