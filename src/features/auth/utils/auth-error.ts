// برای اینکه منطق استخراج خطا را در هر دو صفحه تکرار نکنیم، این فایل را بساز:

// ممکن است Laravel خطایی مثل این برگرداند:
// {
//     "success": false,
//     "message": "اطلاعات واردشده معتبر نیست.",
//     "errors": {
//     "username": [
//         "این نام کاربری قبلاً ثبت شده است."
//     ]
// }
// }
// تابع بالا پیام عمومی و خطاهای هر فیلد را جدا می‌کند تا بتوانیم آن‌ها را در رابط کاربری نمایش دهیم.


type ApiErrorPayload = {
    message?: unknown;
    errors?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

export function getAuthApiError(
    error: unknown,
    fallbackMessage: string
): {
    message: string;
    fieldErrors: Record<string, string>;
} {
    const payload =
        isRecord(error) && "data" in error
            ? error.data as ApiErrorPayload
            : null;

    const fieldErrors: Record<string, string> = {};

    if (payload && isRecord(payload.errors)) {
        for (const [field, messages] of Object.entries(payload.errors)) {
            if (Array.isArray(messages) && typeof messages[0] === "string") {
                fieldErrors[field] = messages[0];
            } else if (typeof messages === "string") {
                fieldErrors[field] = messages;
            }
        }
    }

    return {
        message:
            payload && typeof payload.message === "string"
                ? payload.message
                : fallbackMessage,

        fieldErrors,
    };
}