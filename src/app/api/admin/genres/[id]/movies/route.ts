import { NextRequest, NextResponse } from "next/server";
import { laravelRequest } from "@/lib/api/laravel";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";

type Context = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(request: NextRequest, context: Context) {
    try {
        const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

        if (!token) {
            return NextResponse.json(
                {
                    success: false,
                    message: "ابتدا وارد حساب کاربری شوید.",
                },
                { status: 401 }
            );
        }

        const { id: slug } = await context.params;

        if (!slug || slug.trim().length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "شناسه ژانر معتبر نیست.",
                },
                { status: 400 }
            );
        }

        const searchParams = request.nextUrl.searchParams;
        const page = searchParams.get("page") ?? "1";
        const perPage = searchParams.get("per_page") ?? "12";

        const result = await laravelRequest(
            `/admin/genres/${encodeURIComponent(slug)}/movies?page=${encodeURIComponent(page)}&per_page=${encodeURIComponent(perPage)}`,
            {
                method: "GET",
                token,
            }
        );

        return NextResponse.json(
            result.data ?? {
                success: false,
                message: "دریافت فیلم‌های ژانر ناموفق بود.",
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