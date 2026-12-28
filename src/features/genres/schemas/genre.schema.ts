import { z } from "zod";

export const genreSchema = z.object({
    id: z.number(),
    name_fa: z.string(),
    name_en: z.string().nullable(),
    slug: z.string(),
    description: z.string().nullable(),
    image: z.string().nullable(),
    is_active: z.boolean(),
    sort_order: z.number(),
});

export const genresPaginationSchema = z.object({
    current_page: z.number(),
    last_page: z.number(),
    per_page: z.number(),
    total: z.number(),
});

export const genresListResponseSchema = z.object({
    genres: z.array(genreSchema),
    pagination: genresPaginationSchema,
});

export const createGenreSchema = z.object({
    name_fa: z.string()
        .trim()
        .min(1, "نام فارسی ژانر الزامی است.")
        .max(255, "نام فارسی نباید بیشتر از ۲۵۵ کاراکتر باشد."),

    name_en: z.string()
        .trim()
        .max(255, "نام انگلیسی نباید بیشتر از ۲۵۵ کاراکتر باشد.")
        .nullable()
        .optional(),

    slug: z.string()
        .trim()
        .min(1, "Slug الزامی است.")
        .max(255, "Slug نباید بیشتر از ۲۵۵ کاراکتر باشد."),

    description: z.string().nullable().optional(),

    is_active: z.boolean().optional(),

    sort_order: z.number()
        .int("ترتیب نمایش باید عدد صحیح باشد.")
        .min(0, "ترتیب نمایش نمی‌تواند منفی باشد.")
        .optional(),
});

export const updateGenreSchema = z.object({
    name_fa: z.string()
        .trim()
        .min(1, "نام فارسی ژانر الزامی است.")
        .max(255)
        .optional(),

    name_en: z.string()
        .trim()
        .max(255)
        .nullable()
        .optional(),

    slug: z.string()
        .trim()
        .min(1, "Slug الزامی است.")
        .max(255)
        .optional(),

    description: z.string().nullable().optional(),

    is_active: z.boolean().optional(),

    sort_order: z.number()
        .int()
        .min(0)
        .optional(),
});

export type CreateGenreInput = z.infer<typeof createGenreSchema>;
export type UpdateGenreInput = z.infer<typeof updateGenreSchema>;

// ---

export const genreMovieSchema = z.object({
    id: z.number(),
    title_fa: z.string(),
    title_en: z.string(),
    slug: z.string(),
    poster: z.string().nullable(),
    release_year: z.number(),
    duration: z.number(),
    imdb_rating: z.string(),
});

export const genreMoviesPaginationSchema = z.object({
    current_page: z.number(),
    last_page: z.number(),
    per_page: z.number(),
    total: z.number(),
    from: z.number().nullable(),
    to: z.number().nullable(),
    has_more_pages: z.boolean(),
});

export const genreMoviesResponseSchema = z.object({
    movies: z.array(genreMovieSchema),
    pagination: genreMoviesPaginationSchema,
});
