import { z } from "zod";

// اطلاعات فیلم مرتبط با اسلایدر
export const sliderMovieSchema = z.object({
    id: z.number(),
    title: z.string().nullable(),
    slug: z.string(),
});

// اطلاعات هر اسلایدر
export const sliderSchema = z.object({
    id: z.number(),
    title: z.string(),
    subtitle: z.string().nullable(),
    image: z.string(),
    movie_id: z.number().nullable(),
    movie_slug: z.string().nullable(),
    movie: sliderMovieSchema.nullable(),
    position: z.number(),
    is_active: z.boolean(),
    starts_at: z.string().nullable(),
    ends_at: z.string().nullable(),
    created_at: z.string(),
});

// صفحه‌بندی
export const sliderPaginationSchema = z.object({
    current_page: z.number(),
    last_page: z.number(),
    per_page: z.number(),
    total: z.number(),
    from: z.number().nullable(),
    to: z.number().nullable(),
    has_more_pages: z.boolean(),
});

// پاسخ لیست اسلایدرها
export const slidersListResponseSchema = z.object({
    sliders: z.array(sliderSchema),
    pagination: sliderPaginationSchema,
});

// اعتبارسنجی فرم ایجاد اسلایدر
export const createSliderSchema = z.object({
    title: z.string().trim().min(1, "عنوان اسلایدر الزامی است.").max(255),

    subtitle: z.string().max(255).optional(),

    image: z.file()
        .max(4 * 1024 * 1024, "حجم تصویر نباید بیشتر از ۴ مگابایت باشد.")
        .mime(
            ["image/jpeg", "image/png", "image/webp"],
            "فرمت تصویر باید JPG، PNG یا WEBP باشد."
        ),

    movie_id: z.coerce.number().int().positive("انتخاب فیلم الزامی است."),

    position: z.coerce.number().int().min(0),

    is_active: z.boolean(),

    starts_at: z.string().optional(),

    ends_at: z.string().optional(),
});

// اعتبارسنجی فرم ویرایش اسلایدر
export const updateSliderSchema = z.object({
    title: z.string().trim().min(1, "عنوان اسلایدر الزامی است.").max(255).optional(),

    subtitle: z.string().max(255).optional(),

    image: z.file()
        .max(4 * 1024 * 1024, "حجم تصویر نباید بیشتر از ۴ مگابایت باشد.")
        .mime(
            ["image/jpeg", "image/png", "image/webp"],
            "فرمت تصویر باید JPG، PNG یا WEBP باشد."
        )
        .optional(),

    movie_id: z.coerce.number().int().positive("انتخاب فیلم الزامی است.").optional(),

    position: z.coerce.number().int().min(0).optional(),

    is_active: z.boolean().optional(),

    starts_at: z.string().optional(),

    ends_at: z.string().optional(),
});

export type CreateSliderInput = z.infer<typeof createSliderSchema>;
export type UpdateSliderInput = z.infer<typeof updateSliderSchema>;