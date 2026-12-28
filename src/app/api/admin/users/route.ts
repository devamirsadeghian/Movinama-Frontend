import { NextRequest, NextResponse } from "next/server";
import { laravelRequest } from "@/lib/api/laravel";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";
import type { UsersListResponse } from "@/features/users/types/user.types";

export async function GET(request: NextRequest) {
    try {
        const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

        if (!token) {
            return NextResponse.json(
                {
                    success: false,
                    message: "برای مشاهده کاربران ابتدا وارد حساب کاربری شوید.",
                },
                { status: 401 }
            );
        }

        const searchParams = request.nextUrl.searchParams;

        const rawPage = Number(searchParams.get("page") ?? 1);
        const rawPerPage = Number(searchParams.get("per_page") ?? 12);

        const page =
            Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

        const perPage =
            Number.isInteger(rawPerPage) && rawPerPage > 0
                ? Math.min(rawPerPage, 100)
                : 12;

        const query = new URLSearchParams({
            page: String(page),
            per_page: String(perPage),
        });

        const result = await laravelRequest<UsersListResponse>(
            `/admin/users?${query.toString()}`,
            { token }
        );

        if (result.status === 401) {
            const response = NextResponse.json(
                result.data ?? {
                    success: false,
                    message: "نشست شما منقضی شده است.",
                },
                { status: 401 }
            );

            response.cookies.set({
                name: AUTH_COOKIE_NAME,
                value: "",
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                maxAge: 0,
            });

            return response;
        }

        if (!result.ok || !result.data) {
            return NextResponse.json(
                result.data ?? {
                    success: false,
                    message: "دریافت فهرست کاربران ناموفق بود.",
                },
                { status: result.ok ? 502 : result.status }
            );
        }

        return NextResponse.json(result.data, {
            status: result.status,
        });
    } catch (error) {
        console.error("Get users error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "خطا در برقراری ارتباط با سرور.",
            },
            { status: 500 }
        );
    }
}



export async function POST(request: NextRequest) {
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

        const body = await request.json();

        const result = await laravelRequest(
            "/admin/users",
            {
                method: "POST",
                token,
                body,
            }
        );

        if (!result.ok || !result.data) {
            return NextResponse.json(
                result.data ?? {
                    success: false,
                    message: "ایجاد کاربر ناموفق بود.",
                },
                { status: result.status || 502 }
            );
        }

        return NextResponse.json(result.data, {
            status: result.status,
        });
    } catch (error) {
        console.error("Create user error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "خطا در ارتباط با سرور.",
            },
            { status: 500 }
        );
    }
}

