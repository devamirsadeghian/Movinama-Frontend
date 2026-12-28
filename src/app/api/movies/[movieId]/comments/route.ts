import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { laravelRequest } from "@/lib/api/laravel";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";

type RouteContext = {
    params: Promise<{ movieId: string }>;
};

// دریافت کامنت‌ها
export async function GET(
    request: NextRequest,
    { params }: RouteContext
) {
    try {
        const { movieId } = await params;

        if (!/^\d+$/.test(movieId)) {
            return NextResponse.json(
                { message: "شناسه فیلم معتبر نیست." },
                { status: 400 }
            );
        }

        const query = request.nextUrl.searchParams.toString();

        const result = await laravelRequest(
            `movies/${movieId}/comments${query ? `?${query}` : ""}`
        );

        return NextResponse.json(result.data, {
            status: result.status,
        });
    } catch {
        return NextResponse.json(
            { message: "دریافت کامنت‌ها با خطا مواجه شد." },
            { status: 500 }
        );
    }
}

// ثبت کامنت یا پاسخ ادمین
export async function POST(
    request: NextRequest,
    { params }: RouteContext
) {
    try {
        const { movieId } = await params;

        if (!/^\d+$/.test(movieId)) {
            return NextResponse.json(
                { message: "شناسه فیلم معتبر نیست." },
                { status: 400 }
            );
        }

        const body = await request.json();

        const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;

        const result = await laravelRequest(
            `movies/${movieId}/comments`,
            {
                method: "POST",
                token,
                body,
            }
        );

        return NextResponse.json(result.data, {
            status: result.status,
        });
    } catch {
        return NextResponse.json(
            { message: "ثبت کامنت با خطا مواجه شد." },
            { status: 500 }
        );
    }
}