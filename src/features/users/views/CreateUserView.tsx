"use client";

import { useContext, useState} from "react";

import { createUserSchema } from "@/features/users/schemas/user.schema";
import { useCreateUserMutation } from "@/features/users/api/usersApi";
import { TabContext } from "@/context/TabContext";

const initialForm = {
    name: "",
    username: "",
    mobile: "",
    email: "",
    password: "",
    password_confirmation: "",
};

type FormField = keyof typeof initialForm;

type ApiError = {
    data?: {
        message?: string;
        errors?: Record<string, string[]>;
    };
};

export default function CreateUserView() {
    const [form, setForm] = useState(initialForm);
    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const { handlePageNumber } = useContext(TabContext);

    const [createUser, { isLoading }] = useCreateUserMutation();

    const updateField = (field: FormField, value: string) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));

        setMessage("");
        setIsSuccess(false);
    };

    const fields: {
        name: FormField;
        label: string;
        placeholder: string;
        type: string;
    }[] = [
        {
            name: "name",
            label: "نام و نام خانوادگی",
            placeholder: "نام کاربر را وارد کنید",
            type: "text",
        },
        {
            name: "username",
            label: "نام کاربری",
            placeholder: "نام کاربری را وارد کنید",
            type: "text",
        },
        {
            name: "mobile",
            label: "شماره موبایل",
            placeholder: "09123456789",
            type: "tel",
        },
        {
            name: "email",
            label: "ایمیل",
            placeholder: "example@email.com",
            type: "email",
        },
        {
            name: "password",
            label: "رمز عبور",
            placeholder: "رمز عبور را وارد کنید",
            type: "password",
        },
        {
            name: "password_confirmation",
            label: "تکرار رمز عبور",
            placeholder: "رمز عبور را مجدداً وارد کنید",
            type: "password",
        },
    ];

    function getErrorMessage(error: unknown): string {
        const apiError = error as ApiError;

        const validationErrors = apiError.data?.errors;

        if (validationErrors) {
            const firstError = Object.values(validationErrors)
                .flat()
                .find(Boolean);

            if (firstError) {
                return firstError;
            }
        }

        return (
            apiError.data?.message ||
            "ایجاد کاربر انجام نشد. لطفاً دوباره تلاش کنید."
        );
    }

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();


        setMessage("");
        setIsSuccess(false);

        // اعتبارسنجی اطلاعات فرم
        const validation = createUserSchema.safeParse(form);

        if (!validation.success) {
            setMessage(validation.error.issues[0].message);
            return;
        }

        // فعلاً آپلود تصویر را پشتیبانی نمی‌کنیم.
        const { photo, ...userData } = validation.data;

        try {
            await createUser(userData).unwrap();

            setForm(initialForm);
            setMessage("کاربر با موفقیت ایجاد شد.");
            setIsSuccess(true);
            handlePageNumber({} as React.SyntheticEvent, 2);
        } catch (error) {
            setMessage(getErrorMessage(error));
        }
    }

    function handleClearForm() {
        setForm(initialForm);
        setMessage("");
        setIsSuccess(false);
    }

    return (
        <section dir="rtl" className="w-full space-y-6 text-white">
            <div>
                <h1 className="text-2xl font-bold">ایجاد کاربر</h1>

                <p className="mt-2 text-sm text-zinc-400">
                    افزودن کاربر جدید به سامانه مووینما
                </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-7">
                <div className="mb-6 border-b border-white/10 pb-4">
                    <h2 className="font-bold">
                        اطلاعات حساب کاربری
                    </h2>

                    <p className="mt-2 text-xs text-zinc-500">
                        اطلاعات اولیه حساب را وارد کنید.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                    {fields.map((field) => (
                        <div key={field.name} className="space-y-2">
                            <label
                                htmlFor={field.name}
                                className="block text-sm text-zinc-300"
                            >
                                {field.label}
                            </label>

                            <input
                                id={field.name}
                                type={field.type}
                                inputMode={
                                    field.name === "mobile"
                                        ? "numeric"
                                        : undefined
                                }
                                maxLength={
                                    field.name === "mobile"
                                        ? 11
                                        : undefined
                                }
                                dir={
                                    field.name === "mobile" ||
                                    field.name === "email"
                                        ? "rtl"
                                        : undefined
                                }
                                value={form[field.name]}
                                onChange={(event) =>
                                    updateField(
                                        field.name,
                                        event.target.value
                                    )
                                }
                                placeholder={field.placeholder}
                                autoComplete="off"
                                disabled={isLoading}
                                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500 disabled:opacity-50"
                            />
                        </div>
                    ))}

                    {message && (
                        <div
                            role="alert"
                            className={`rounded-xl p-3 text-sm sm:col-span-2 ${
                                isSuccess
                                    ? "border border-green-500/20 bg-green-500/10 text-green-400"
                                    : "border border-red-500/20 bg-red-500/10 text-red-400"
                            }`}
                        >
                            {message}
                        </div>
                    )}

                    <div className="flex flex-col justify-end gap-3 sm:col-span-2 sm:flex-row">
                        <button
                            type="button"
                            onClick={handleClearForm}
                            disabled={isLoading}
                            className="rounded-xl border border-white/10 px-5 py-3 text-sm transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            پاک کردن فرم
                        </button>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoading
                                ? "در حال ثبت..."
                                : "ثبت کاربر"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
