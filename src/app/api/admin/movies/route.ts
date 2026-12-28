import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { laravelRequest } from "@/lib/api/laravel";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";

export async function GET(request: NextRequest) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

        if (!token) {
            return NextResponse.json(
                { success: false, message: "لطفاً وارد حساب کاربری شوید." },
                { status: 401 }
            );
        }

        const searchParams = request.nextUrl.searchParams;

        const query = searchParams.toString();

        const result = await laravelRequest(
            `admin/movies${query ? `?${query}` : ""}`,
            { token }
        );

        return NextResponse.json(result.data, {
            status: result.status,
        });
    } catch {
        return NextResponse.json(
            { success: false, message: "خطا در دریافت فیلم‌ها." },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

        if (!token) {
            return NextResponse.json(
                { success: false, message: "لطفاً وارد حساب کاربری شوید." },
                { status: 401 }
            );
        }

        const formData = await request.formData();

        const result = await laravelRequest(
            "admin/movies",
            {
                method: "POST",
                token,
                body: formData,
            }
        );

        return NextResponse.json(result.data, {
            status: result.status,
        });
    } catch {
        return NextResponse.json(
            { success: false, message: "خطا در ایجاد فیلم." },
            { status: 500 }
        );
    }
}