import { NextRequest, NextResponse } from "next/server";

import { laravelRequest } from "@/lib/api/laravel";
import {
    AUTH_COOKIE_NAME,
    clearAuthCookie,
} from "@/lib/auth/auth-cookie";

export async function POST(request: NextRequest) {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        const response = NextResponse.json({
            success: true,
            message: "از حساب کاربری خارج شدید.",
        });

        clearAuthCookie(response);

        return response;
    }

    try {
        const result = await laravelRequest(
            "/logout",
            {
                method: "POST",
                token,
            }
        );

        const response = NextResponse.json(
            result.data ?? {
                success: result.ok,
                message: result.ok
                    ? "از حساب کاربری خارج شدید."
                    : "خروج از حساب با خطا مواجه شد.",
            },
            { status: result.status }
        );

        // حتی اگر توکن در Laravel قبلاً باطل شده باشد،
        // کوکی محلی را پاک می‌کنیم.
        clearAuthCookie(response);

        return response;
    } catch {
        // در صورت قطع ارتباط با Laravel،
        // کوکی محلی پاک می‌شود؛ اما ابطال توکن در Laravel تضمین نشده است.
        const response = NextResponse.json(
            {
                success: false,
                message: "ارتباط با سرور برقرار نشد.",
            },
            { status: 502 }
        );

        clearAuthCookie(response);

        return response;
    }
}
