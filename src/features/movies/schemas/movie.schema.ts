import { z } from "zod";

export const movieSchema = z.object({
    title_fa: z.string().min(1, "عنوان فارسی الزامی است").max(255),
    title_en: z.string().min(1, "عنوان انگلیسی الزامی است").max(255),
    slug: z.string().min(1, "اسلاگ الزامی است").max(255),

    description: z.string().optional(),

    poster: z.union([z.instanceof(File), z.null()]).optional()
        .refine(
            (file) => !file || ["image/jpeg", "image/png", "image/webp"].includes(file.type),
            "فرمت پوستر باید JPG، PNG یا WEBP باشد"
        )
        .refine(
            (file) => !file || file.size <= 5 * 1024 * 1024,
            "حجم پوستر نباید بیشتر از ۵ مگابایت باشد"
        ),

    backdrop: z.union([z.instanceof(File), z.null()]).optional()
        .refine(
            (file) => !file || ["image/jpeg", "image/png", "image/webp"].includes(file.type),
            "فرمت بک‌دراپ باید JPG، PNG یا WEBP باشد"
        )
        .refine(
            (file) => !file || file.size <= 10 * 1024 * 1024,
            "حجم بک‌دراپ نباید بیشتر از ۱۰ مگابایت باشد"
        ),

    trailer_url: z.string().max(2048).optional(),
    video_url: z.string().max(2048).optional(),

    release_year: z.number().int().min(1888).max(2100).nullable(),
    duration: z.number().int().min(1).max(65535).nullable(),

    imdb_id: z.string().max(20).nullable(),
    imdb_rating: z.number().min(0).max(10).nullable(),
    age_rating: z.string().max(20).nullable(),

    status: z.enum(["draft", "published", "archived"]),
    is_featured: z.boolean(),

    director: z.string().max(255).nullable(),

    actors: z.array(
        z.string().trim().min(1).max(150)
    ),

    genre_ids: z.array(
        z.number().int().positive()
    ),
});

export type MovieFormData = z.infer<typeof movieSchema>;