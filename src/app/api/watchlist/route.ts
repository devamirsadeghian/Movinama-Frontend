
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { laravelRequest } from "@/lib/api/laravel";
import {
    AUTH_COOKIE_NAME,
    clearAuthCookie,
} from "@/lib/auth/auth-cookie";

// دریافت لیست تماشا
export async function GET(request: NextRequest) {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return NextResponse.json(
            {
                success: false,
                message: "برای مشاهده لیست تماشا وارد حساب کاربری شوید.",
            },
            { status: 401 }
        );
    }

    const query = request.nextUrl.searchParams.toString();

    try {
        const result = await laravelRequest(
            `watchlist${query ? `?${query}` : ""}`,
            { token }
        );

        const response = NextResponse.json(result.data, {
            status: result.status,
        });

        if (result.status === 401) {
            clearAuthCookie(response);
        }

        return response;
    } catch {
        return NextResponse.json(
            {
                success: false,
                message: "ارتباط با سرور برقرار نشد.",
            },
            { status: 500 }
        );
    }
}

// اضافه کردن فیلم به لیست تماشا
export async function POST(request: NextRequest) {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return NextResponse.json(
            {
                success: false,
                message: "برای افزودن فیلم وارد حساب کاربری شوید.",
            },
            { status: 401 }
        );
    }

    try {
        const body = await request.json();

        const result = await laravelRequest(
            "watchlist",
            {
                method: "POST",
                token,
                body,
            }
        );

        const response = NextResponse.json(result.data, {
            status: result.status,
        });

        if (result.status === 401) {
            clearAuthCookie(response);
        }

        return response;
    } catch {
        return NextResponse.json(
            {
                success: false,
                message: "ارتباط با سرور برقرار نشد.",
            },
            { status: 500 }
        );
    }
}
