import { NextRequest, NextResponse } from "next/server";
import { laravelRequest } from "@/lib/api/laravel";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";

function getToken(request: NextRequest) {
    return request.cookies.get(AUTH_COOKIE_NAME)?.value;
}

// دریافت فهرست ژانرها
export async function GET(request: NextRequest) {
    try {
        const token = getToken(request);

        if (!token) {
            return NextResponse.json(
                {
                    success: false,
                    message: "ابتدا وارد حساب کاربری شوید.",
                },
                { status: 401 }
            );
        }

        const searchParams = request.nextUrl.searchParams;

        const page = searchParams.get("page") ?? "1";
        const perPage = searchParams.get("per_page") ?? "12";

        const result = await laravelRequest(
            `/admin/genres?page=${encodeURIComponent(page)}&per_page=${encodeURIComponent(perPage)}`,
            {
                method: "GET",
                token,
            }
        );

        return NextResponse.json(
            result.data ?? {
                success: false,
                message: "دریافت فهرست ژانرها ناموفق بود.",
            },
            { status: result.status }
        );
    } catch {
        return NextResponse.json(
            {
                success: false,
                message: "خطا در ارتباط با سرور.",
            },
            { status: 500 }
        );
    }
}

// ایجاد ژانر
export async function POST(request: NextRequest) {
    try {
        const token = getToken(request);

        if (!token) {
            return NextResponse.json(
                {
                    success: false,
                    message: "ابتدا وارد حساب کاربری شوید.",
                },
                { status: 401 }
            );
        }

        const body = await request.json();

        const result = await laravelRequest("/admin/genres", {
            method: "POST",
            token,
            body,
        });

        return NextResponse.json(
            result.data ?? {
                success: false,
                message: "ایجاد ژانر ناموفق بود.",
            },
            { status: result.status }
        );
    } catch {
        return NextResponse.json(
            {
                success: false,
                message: "خطا در ارتباط با سرور.",
            },
            { status: 500 }
        );
    }
}