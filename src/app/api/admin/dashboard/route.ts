import { NextRequest, NextResponse } from "next/server";

import { laravelRequest } from "@/lib/api/laravel";
import {
    AUTH_COOKIE_NAME,
    clearAuthCookie,
} from "@/lib/auth/auth-cookie";

import type { AdminDashboardResponse } from "@/features/dashboard/types/dashboard.types";

export async function GET(request: NextRequest) {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return NextResponse.json(
            {
                success: false,
                message: "احراز هویت انجام نشده است.",
            },
            { status: 401 }
        );
    }

    try {
        const result = await laravelRequest<AdminDashboardResponse>(
            "/admin/dashboard",
            {
                method: "GET",
                token,
            }
        );

        if (result.status === 401) {
            const response = NextResponse.json(result.data, {
                status: 401,
            });

            clearAuthCookie(response);

            return response;
        }

        return NextResponse.json(
            result.data ?? {
                success: false,
                message: "پاسخ معتبری از سرور دریافت نشد.",
            },
            { status: result.status }
        );
    } catch {
        return NextResponse.json(
            {
                success: false,
                message: "خطا در برقراری ارتباط با سرور.",
            },
            { status: 500 }
        );
    }
}