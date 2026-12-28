"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import { useCreateMovieMutation } from "../api/moviesApi";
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

export default function CreateMovieView() {
    const router = useRouter();

    // اطلاعات فرم
    const [formData, setFormData] = useState<MovieFormData>(initialFormData);

    // ورودی بازیگر و جست‌وجوی ژانر
    const [actorInput, setActorInput] = useState("");
    const [genreSearch, setGenreSearch] = useState("");

    // خطاهای اعتبارسنجی
    const [errors, setErrors] = useState<Record<string, string>>({});

    // خطای عمومی سرور
    const [serverError, setServerError] = useState("");

    // در CreateMovieView.tsx، کنار stateهای فعلی این دو state را اضافه کن:
    const [trailerFile, setTrailerFile] = useState<File | null>(null);
    const [videoFile, setVideoFile] = useState<File | null>(null);

    // دریافت ژانرها
    const {
        data: genresData,
        isLoading: isLoadingGenres,
        isError: isGenresError,
    } = useGetGenresQuery({});

    // ثبت فیلم
    const [createMovie, { isLoading }] = useCreateMovieMutation();

    const genres = genresData?.genres ?? [];

    // تغییر مقدار فیلدهای فرم
    function handleChange<K extends keyof MovieFormData>(
        field: K,
        value: MovieFormData[K]
    ) {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    // اضافه کردن بازیگر
    function addActor() {
        const name = actorInput.trim();

        if (!name) return;

        const alreadyExists = formData.actors.some(
            (actor) => actor.toLowerCase() === name.toLowerCase()
        );

        if (alreadyExists) {
            setActorInput("");
            return;
        }

        handleChange("actors", [...formData.actors, name]);
        setActorInput("");
    }

    // حذف بازیگر
    function removeActor(name: string) {
        handleChange(
            "actors",
            formData.actors.filter((actor) => actor !== name)
        );
    }

    // ساخت FormData برای ارسال به بک‌اند
    function createMovieFormData(data: MovieFormData): FormData {
        const body = new FormData();

        body.append("title_fa", data.title_fa);
        body.append("title_en", data.title_en);
        body.append("slug", data.slug);

        body.append("description", data.description ?? "");

        if (trailerFile) {
            body.append("trailer_url", trailerFile);
        }

        if (videoFile) {
            body.append("video_url", videoFile);
        }

        body.append(
            "release_year",
            data.release_year?.toString() ?? ""
        );

        body.append(
            "duration",
            data.duration?.toString() ?? ""
        );

        body.append("imdb_id", data.imdb_id ?? "");

        body.append(
            "imdb_rating",
            data.imdb_rating?.toString() ?? ""
        );

        body.append("age_rating", data.age_rating ?? "");
        body.append("status", data.status);

        body.append(
            "is_featured",
            data.is_featured ? "1" : "0"
        );

        // نام کارگردان
        body.append("director", data.director ?? "");

        // پوستر
        if (data.poster instanceof File) {
            body.append("poster", data.poster);
        }

        // بک‌دراپ
        if (data.backdrop instanceof File) {
            body.append("backdrop", data.backdrop);
        }

        // بازیگران
        data.actors.forEach((actor, index) => {
            body.append(`actors[${index}]`, actor);
        });

        // ژانرها
        data.genre_ids.forEach((genreId, index) => {
            body.append(`genre_ids[${index}]`, genreId.toString());
        });

        return body;
    }

    // ثبت فرم
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setErrors({});
        setServerError("");

        // اطلاعات نهایی فرم
        const finalData: MovieFormData = {
            ...formData,
        };

        if (trailerFile && trailerFile.size > 100 * 1024 * 1024) {
            setErrors({ trailer_url: "حجم تریلر نباید بیشتر از ۱۰۰ مگابایت باشد." });
            return;
        }

        if (videoFile && videoFile.size > 500 * 1024 * 1024) {
            setErrors({ video_url: "حجم ویدئو نباید بیشتر از ۵۰۰ مگابایت باشد." });
            return;
        }

        // اعتبارسنجی با Zod
        const validation = movieSchema.safeParse(finalData);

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

        // ساخت اطلاعات قابل ارسال
        const body = createMovieFormData(validation.data);

        try {
            await createMovie(body).unwrap();

            alert("فیلم با موفقیت ثبت شد.");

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

                    // خطاهای اعتبارسنجی Laravel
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

                    // خطای عمومی Laravel
                    if (typeof response.message === "string") {
                        setServerError(response.message);
                        return;
                    }
                }
            }

            setServerError("ثبت فیلم با خطا مواجه شد.");
        }
    }

    return (
        <section dir="rtl" className="w-full space-y-6 text-white">
            <div>
                <h1 className="text-2xl font-bold">
                    ثبت فیلم جدید
                </h1>

                <p className="mt-2 text-sm text-zinc-400">
                    اطلاعات فیلم را وارد و ثبت کن.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* اطلاعات اصلی */}
                <section className="space-y-5 rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-7">
                    <div className="border-b border-white/10 pb-4">
                        <h2 className="font-bold">اطلاعات اصلی فیلم</h2>
                        <p className="mt-2 text-xs text-zinc-500">
                            عنوان، مشخصات و توضیحات فیلم
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {[
                            { label: "عنوان فارسی *", field: "title_fa" as const },
                            { label: "عنوان انگلیسی *", field: "title_en" as const },
                            { label: "اسلاگ *", field: "slug" as const },
                        ].map((item) => (
                            <div key={item.field} className="space-y-2">
                                <label className="block text-sm text-zinc-300">
                                    {item.label}
                                </label>

                                <input
                                    type="text"
                                    value={formData[item.field]}
                                    onChange={(event) =>
                                        handleChange(item.field, event.target.value)
                                    }
                                    disabled={isLoading}
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                                />

                                {errors[item.field] && (
                                    <p className="text-xs text-red-400">
                                        {errors[item.field]}
                                    </p>
                                )}
                            </div>
                        ))}

                        <div className="space-y-2">
                            <label className="block text-sm text-zinc-300">
                                سال انتشار
                            </label>

                            <input
                                type="number"
                                value={formData.release_year ?? ""}
                                onChange={(event) =>
                                    handleChange(
                                        "release_year",
                                        event.target.value === ""
                                            ? null
                                            : Number(event.target.value)
                                    )
                                }
                                disabled={isLoading}
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-red-500 disabled:opacity-50"
                            />

                            {errors.release_year && (
                                <p className="text-xs text-red-400">
                                    {errors.release_year}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm text-zinc-300">
                                مدت زمان (دقیقه)
                            </label>

                            <input
                                type="number"
                                min="1"
                                value={formData.duration ?? ""}
                                onChange={(event) =>
                                    handleChange(
                                        "duration",
                                        event.target.value === ""
                                            ? null
                                            : Number(event.target.value)
                                    )
                                }
                                disabled={isLoading}
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-red-500 disabled:opacity-50"
                            />

                            {errors.duration && (
                                <p className="text-xs text-red-400">
                                    {errors.duration}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm text-zinc-300">
                                رده سنی
                            </label>

                            <input
                                type="text"
                                value={formData.age_rating ?? ""}
                                onChange={(event) =>
                                    handleChange("age_rating", event.target.value || null)
                                }
                                placeholder="مثلاً PG-13"
                                disabled={isLoading}
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                            />

                            {errors.age_rating && (
                                <p className="text-xs text-red-400">
                                    {errors.age_rating}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm text-zinc-300">
                            توضیحات
                        </label>

                        <textarea
                            rows={5}
                            value={formData.description ?? ""}
                            onChange={(event) =>
                                handleChange("description", event.target.value)
                            }
                            disabled={isLoading}
                            className="w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-red-500 disabled:opacity-50"
                        />

                        {errors.description && (
                            <p className="text-xs text-red-400">
                                {errors.description}
                            </p>
                        )}
                    </div>
                </section>

                {/* اطلاعات IMDb */}
                <section className="space-y-5 rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-7">
                    <div className="border-b border-white/10 pb-4">
                        <h2 className="font-bold">اطلاعات IMDb</h2>
                        <p className="mt-2 text-xs text-zinc-500">
                            شناسه و امتیاز فیلم در IMDb
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="block text-sm text-zinc-300">
                                شناسه IMDb
                            </label>

                            <input
                                type="text"
                                value={formData.imdb_id ?? ""}
                                onChange={(event) =>
                                    handleChange("imdb_id", event.target.value || null)
                                }
                                disabled={isLoading}
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-red-500 disabled:opacity-50"
                            />

                            {errors.imdb_id && (
                                <p className="text-xs text-red-400">
                                    {errors.imdb_id}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm text-zinc-300">
                                امتیاز IMDb
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="10"
                                step="0.1"
                                value={formData.imdb_rating ?? ""}
                                onChange={(event) =>
                                    handleChange(
                                        "imdb_rating",
                                        event.target.value === ""
                                            ? null
                                            : Number(event.target.value)
                                    )
                                }
                                disabled={isLoading}
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-red-500 disabled:opacity-50"
                            />

                            {errors.imdb_rating && (
                                <p className="text-xs text-red-400">
                                    {errors.imdb_rating}
                                </p>
                            )}
                        </div>
                    </div>
                </section>

                {/* لینک‌ها */}
                <section className="space-y-5 rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-7">
                    <div className="border-b border-white/10 pb-4">
                        <h2 className="font-bold">لینک‌های فیلم</h2>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {/* فایل تریلر */}
                        <div className="space-y-2">
                            <label className="block text-sm text-zinc-300">
                                فایل تریلر (MP4 یا WebM)
                            </label>

                            <input
                                type="file"
                                accept="video/mp4,video/webm"
                                disabled={isLoading}
                                onChange={(event) =>
                                    setTrailerFile(event.target.files?.[0] ?? null)
                                }
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-400"
                            />

                            {trailerFile && (
                                <p className="text-xs text-zinc-500">
                                    {trailerFile.name}
                                </p>
                            )}
                        </div>

                        {/* فایل ویدئوی اصلی */}
                        <div className="space-y-2">
                            <label className="block text-sm text-zinc-300">
                                فایل ویدئوی اصلی (MP4 یا WebM)
                            </label>

                            <input
                                type="file"
                                accept="video/mp4,video/webm"
                                disabled={isLoading}
                                onChange={(event) =>
                                    setVideoFile(event.target.files?.[0] ?? null)
                                }
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-400"
                            />

                            {videoFile && (
                                <p className="text-xs text-zinc-500">
                                    {videoFile.name}
                                </p>
                            )}
                        </div>
                    </div>
                </section>

                {/* تصاویر */}
                <section className="space-y-5 rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-7">
                    <div className="border-b border-white/10 pb-4">
                        <h2 className="font-bold">تصاویر فیلم</h2>
                        <p className="mt-2 text-xs text-zinc-500">
                            فرمت‌های مجاز JPG، PNG و WEBP
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {[
                            { label: "پوستر فیلم", field: "poster" as const },
                            { label: "تصویر بک‌دراپ", field: "backdrop" as const },
                        ].map((item) => (
                            <div key={item.field} className="space-y-2">
                                <label className="block text-sm text-zinc-300">
                                    {item.label}
                                </label>

                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    disabled={isLoading}
                                    onChange={(event) =>
                                        handleChange(
                                            item.field,
                                            event.target.files?.[0] ?? null
                                        )
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-[11px] text-sm text-zinc-400 outline-none file:ml-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-red-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-red-700 focus:border-red-500 disabled:opacity-50"
                                />

                                {errors[item.field] && (
                                    <p className="text-xs text-red-400">
                                        {errors[item.field]}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* کارگردان، ژانرها و بازیگران */}
                <section className="space-y-5 rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-7">
                    <div className="border-b border-white/10 pb-4">
                        <h2 className="font-bold">
                            عوامل و دسته‌بندی فیلم
                        </h2>
                    </div>

                    {/* کارگردان */}
                    <div className="space-y-2">
                        <label className="block text-sm text-zinc-300">
                            نام کارگردان
                        </label>

                        <input
                            type="text"
                            value={formData.director ?? ""}
                            onChange={(event) =>
                                handleChange("director", event.target.value)
                            }
                            placeholder="نام کارگردان را وارد کن"
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />

                        {errors.director && (
                            <p className="text-xs text-red-400">
                                {errors.director}
                            </p>
                        )}

                        <p className="text-xs text-zinc-500">
                            اگر کارگردان در دیتابیس وجود نداشته باشد، به‌صورت خودکار ثبت می‌شود.
                        </p>
                    </div>

                    {/* ژانرها */}
                    <div className="space-y-3">
                        <label className="block text-sm text-zinc-300">
                            ژانرها
                        </label>

                        <input
                            type="text"
                            value={genreSearch}
                            onChange={(event) =>
                                setGenreSearch(event.target.value)
                            }
                            placeholder="جست‌وجوی ژانر..."
                            disabled={isLoading}
                            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                        />

                        {isLoadingGenres && (
                            <p className="text-xs text-zinc-500">
                                در حال دریافت ژانرها...
                            </p>
                        )}

                        {isGenresError && (
                            <p className="text-xs text-red-400">
                                دریافت ژانرها با خطا مواجه شد.
                            </p>
                        )}

                        {!isLoadingGenres && !isGenresError && (
                            <div className="max-h-52 space-y-3 overflow-y-auto rounded-xl border border-white/10 bg-black/20 p-4">
                                {genres
                                    .filter((genre) =>
                                        genre.name_fa.includes(genreSearch.trim())
                                    )
                                    .map((genre) => (
                                        <label
                                            key={genre.id}
                                            className="flex cursor-pointer items-center gap-3 text-sm text-zinc-300"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={formData.genre_ids.includes(genre.id)}
                                                disabled={isLoading}
                                                onChange={(event) => {
                                                    const selectedGenres = event.target.checked
                                                        ? [...formData.genre_ids, genre.id]
                                                        : formData.genre_ids.filter(
                                                            (id) => id !== genre.id
                                                        );

                                                    handleChange("genre_ids", selectedGenres);
                                                }}
                                                className="h-4 w-4 accent-red-600"
                                            />

                                            {genre.name_fa}
                                        </label>
                                    ))}

                                {genres.filter((genre) =>
                                    genre.name_fa.includes(genreSearch.trim())
                                ).length === 0 && (
                                    <p className="text-xs text-zinc-500">
                                        ژانری پیدا نشد.
                                    </p>
                                )}
                            </div>
                        )}

                        <p className="text-xs text-zinc-500">
                            {formData.genre_ids.length} ژانر انتخاب شده است.
                        </p>

                        {errors.genre_ids && (
                            <p className="text-xs text-red-400">
                                {errors.genre_ids}
                            </p>
                        )}
                    </div>

                    {/* بازیگران */}
                    <div className="space-y-3">
                        <label className="block text-sm text-zinc-300">
                            بازیگران
                        </label>

                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={actorInput}
                                onChange={(event) =>
                                    setActorInput(event.target.value)
                                }
                                onKeyDown={(event) => {
                                    if (event.key === "Enter") {
                                        event.preventDefault();
                                        addActor();
                                    }
                                }}
                                placeholder="نام بازیگر را وارد کن"
                                disabled={isLoading}
                                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                            />

                            <button
                                type="button"
                                onClick={addActor}
                                disabled={isLoading || !actorInput.trim()}
                                className="rounded-xl bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                            >
                                افزودن
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {formData.actors.map((actor) => (
                                <span
                                    key={actor}
                                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-zinc-200"
                                >
                                    {actor}

                                    <button
                                        type="button"
                                        onClick={() => removeActor(actor)}
                                        disabled={isLoading}
                                        className="text-red-400 hover:text-red-300"
                                        aria-label={`حذف ${actor}`}
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>

                        {formData.actors.length === 0 && (
                            <p className="text-xs text-zinc-500">
                                هنوز بازیگری اضافه نشده است.
                            </p>
                        )}

                        {errors.actors && (
                            <p className="text-xs text-red-400">
                                {errors.actors}
                            </p>
                        )}
                    </div>
                </section>

                {/* تنظیمات انتشار */}
                <section className="space-y-5 rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-7">
                    <div className="border-b border-white/10 pb-4">
                        <h2 className="font-bold">تنظیمات انتشار</h2>
                    </div>

                    <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-300">
                        <input
                            type="checkbox"
                            checked={formData.is_featured}
                            disabled={isLoading}
                            onChange={(event) =>
                                handleChange("is_featured", event.target.checked)
                            }
                            className="h-4 w-4 cursor-pointer accent-red-600"
                        />
                        فیلم ویژه
                    </label>

                    <div className="flex flex-wrap items-center gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm text-zinc-300">
                                وضعیت فیلم
                            </label>

                            <select
                                value={formData.status}
                                onChange={(event) =>
                                    handleChange("status", event.target.value as MovieStatus)
                                }
                                disabled={isLoading}
                                className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-red-500 disabled:opacity-50"
                            >
                                <option value="draft">پیش‌نویس</option>
                                <option value="published">منتشر شده</option>
                                <option value="archived">بایگانی شده</option>
                            </select>

                            {errors.status && (
                                <p className="text-xs text-red-400">
                                    {errors.status}
                                </p>
                            )}
                        </div>
                    </div>
                </section>

                {/* خطای سرور */}
                {serverError && (
                    <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                        {serverError}
                    </div>
                )}

                {/* دکمه‌ها */}
                <div className="flex flex-col justify-end gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        disabled={isLoading}
                        className="rounded-xl border border-white/10 px-5 py-3 text-sm transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        انصراف
                    </button>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isLoading ? "در حال ثبت فیلم..." : "ثبت فیلم"}
                    </button>
                </div>
            </form>
        </section>
    );
}
