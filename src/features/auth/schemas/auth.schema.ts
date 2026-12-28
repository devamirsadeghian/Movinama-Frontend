import { z } from "zod";

export const registerSchema = z
    .object({
        username: z
            .string()
            .trim()
            .min(3, "نام کاربری حداقل ۳ کاراکتر باشد")
            .max(20, "نام کاربری حداکثر ۲۰ کاراکتر باشد")
            .regex(
                /^[a-zA-Z0-9_]+$/,
                "نام کاربری فقط شامل حروف انگلیسی، اعداد و _ باشد"
            ),

        password: z
            .string()
            .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
            .max(100, "رمز عبور بیش از حد طولانی است"),

        confirmPassword: z
            .string()
            .min(1, "تکرار رمز عبور را وارد کنید"),
    })
    .refine(
        (data) => data.password === data.confirmPassword,
        {
            message: "رمز عبور و تکرار آن یکسان نیستند",
            path: ["confirmPassword"],
        }
    );

export const loginSchema = z.object({
    username: z
        .string()
        .trim()
        .min(3, "نام کاربری حداقل ۳ کاراکتر باشد")
        .max(20, "فرمت نام کاربری معتبر نیست")
        .regex(
            /^[a-zA-Z0-9_]+$/,
            "فرمت نام کاربری معتبر نیست"
        ),

    password: z
        .string()
        .min(1, "رمز عبور را وارد کنید"),
});

export type RegisterFormData = z.infer<
    typeof registerSchema
>;

export type LoginFormData = z.infer<
    typeof loginSchema
>;
