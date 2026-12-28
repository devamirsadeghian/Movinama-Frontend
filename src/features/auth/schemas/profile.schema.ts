
import { z } from "zod";

export const profileSchema = z.object({
    name: z.string().max(100, "نام نباید بیشتر از ۱۰۰ کاراکتر باشد."),
    email: z.union([
        z.literal(""),
        z.string().email("ایمیل معتبر نیست."),
    ]),
    mobile: z.union([
        z.literal(""),
        z.string().regex(/^09\d{9}$/, "شماره موبایل باید ۱۱ رقم باشد."),
    ]),
    current_password: z.string(),
    password: z.string(),
    password_confirmation: z.string(),
}).refine(
    (data) => {
        if (!data.password) return true;
        return data.current_password.length > 0;
    },
    {
        message: "برای تغییر رمز، رمز فعلی را وارد کنید.",
        path: ["current_password"],
    }
).refine(
    (data) => {
        if (!data.password) return true;
        return data.password.length >= 8;
    },
    {
        message: "رمز جدید باید حداقل ۸ کاراکتر باشد.",
        path: ["password"],
    }
).refine(
    (data) => data.password === data.password_confirmation,
    {
        message: "تکرار رمز عبور با رمز جدید مطابقت ندارد.",
        path: ["password_confirmation"],
    }
);

export type ProfileFormData = z.infer<typeof profileSchema>;
