import { z } from "zod";

const allowedPhotoTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
];

const photoSchema = z
    .file()
    .max(2 * 1024 * 1024, "حجم تصویر نباید بیشتر از ۲ مگابایت باشد.")
    .mime(allowedPhotoTypes, "فرمت تصویر باید JPG، PNG یا WEBP باشد.")
    .nullable()
    .optional();

const mobileSchema = z.preprocess(
    (value) => value === "" ? null : value,
    z.string().regex(
        /^09[0-9]{9}$/,
        "شماره موبایل باید ۱۱ رقم باشد و با 09 شروع شود."
    ).nullable().optional()
);

const optionalEmail = z.preprocess(
    (value) => value === "" ? null : value,
    z.string()
        .email("فرمت ایمیل معتبر نیست.")
        .max(255, "ایمیل بیش از حد طولانی است.")
        .nullable()
        .optional()
);

const statusSchema = z.enum(["active", "inactive"]).optional();

const rolesSchema = z.array(z.string().min(1)).optional();

export const createUserSchema = z
    .object({
        name: z.string()
            .min(1, "وارد کردن نام الزامی است.")
            .max(255, "نام نباید بیشتر از ۲۵۵ کاراکتر باشد."),

        username: z.string()
            .min(3, "نام کاربری باید حداقل ۳ کاراکتر باشد.")
            .max(50, "نام کاربری نباید بیشتر از ۵۰ کاراکتر باشد."),

        mobile: mobileSchema,

        email: optionalEmail,

        password: z.string()
            .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),

        password_confirmation: z.string()
            .min(1, "تأیید رمز عبور الزامی است."),

        photo: photoSchema,

        status: statusSchema,

        roles: rolesSchema,
    })
    .refine(
        (data) => data.password === data.password_confirmation,
        {
            message: "رمز عبور و تکرار آن یکسان نیستند.",
            path: ["password_confirmation"],
        }
    );

export const updateUserSchema = z
    .object({
        name: z.string()
            .min(1, "نام نمی‌تواند خالی باشد.")
            .max(255, "نام نباید بیشتر از ۲۵۵ کاراکتر باشد.")
            .optional(),

        username: z.string()
            .min(3, "نام کاربری باید حداقل ۳ کاراکتر باشد.")
            .max(50, "نام کاربری نباید بیشتر از ۵۰ کاراکتر باشد.")
            .optional(),

        mobile: mobileSchema,

        email: optionalEmail,

        password: z.preprocess(
            (value) => value === "" ? undefined : value,
            z.string()
                .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد.")
                .nullable()
                .optional()
        ),

        password_confirmation: z.preprocess(
            (value) => value === "" ? undefined : value,
            z.string().nullable().optional()
        ),

        photo: photoSchema,

        status: statusSchema,

        roles: rolesSchema,
    })
    .superRefine((data, context) => {
        if (data.password && !data.password_confirmation) {
            context.addIssue({
                code: "custom",
                message: "تأیید رمز عبور الزامی است.",
                path: ["password_confirmation"],
            });
        }

        if (
            data.password &&
            data.password !== data.password_confirmation
        ) {
            context.addIssue({
                code: "custom",
                message: "رمز عبور و تکرار آن یکسان نیستند.",
                path: ["password_confirmation"],
            });
        }
    });

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;

