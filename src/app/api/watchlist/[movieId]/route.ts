
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { laravelRequest } from "@/lib/api/laravel";
import {
    AUTH_COOKIE_NAME,
    clearAuthCookie,
} from "@/lib/auth/auth-cookie";

// حذف فیلم از لیست تماشا
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ movieId: string }> }
) {
    const { movieId } = await params;

    if (!/^\d+$/.test(movieId)) {
        return NextResponse.json(
            {
                success: false,
                message: "شناسه فیلم معتبر نیست.",
            },
            { status: 400 }
        );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return NextResponse.json(
            {
                success: false,
                message: "برای حذف فیلم وارد حساب کاربری شوید.",
            },
            { status: 401 }
        );
    }

    try {
        const result = await laravelRequest(
            `watchlist/${movieId}`,
            {
                method: "DELETE",
                token,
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
