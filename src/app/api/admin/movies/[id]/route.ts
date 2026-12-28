import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { laravelRequest } from "@/lib/api/laravel";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";

type RouteContext = {
    params: Promise<{
        id: string;
    }>;
};

async function getToken() {
    const cookieStore = await cookies();
    return cookieStore.get(AUTH_COOKIE_NAME)?.value;
}

export async function GET(
    request: NextRequest,
    context: RouteContext
) {
    try {
        const token = await getToken();

        if (!token) {
            return NextResponse.json(
                { success: false, message: "لطفاً وارد حساب کاربری شوید." },
                { status: 401 }
            );
        }

        const { id } = await context.params;

        const result = await laravelRequest(
            `admin/movies/${id}`,
            { token }
        );

        return NextResponse.json(result.data, {
            status: result.status,
        });
    } catch {
        return NextResponse.json(
            { success: false, message: "خطا در دریافت اطلاعات فیلم." },
            { status: 500 }
        );
    }
}

export async function POST(
    request: NextRequest,
    context: RouteContext
) {
    try {
        const token = await getToken();

        if (!token) {
            return NextResponse.json(
                { success: false, message: "لطفاً وارد حساب کاربری شوید." },
                { status: 401 }
            );
        }

        const { id } = await context.params;
        const formData = await request.formData();

        const result = await laravelRequest(
            `admin/movies/${id}`,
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
            { success: false, message: "خطا در ویرایش فیلم." },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: NextRequest,
    context: RouteContext
) {
    try {
        const token = await getToken();

        if (!token) {
            return NextResponse.json(
                { success: false, message: "لطفاً وارد حساب کاربری شوید." },
                { status: 401 }
            );
        }

        const { id } = await context.params;

        const result = await laravelRequest(
            `admin/movies/${id}`,
            {
                method: "DELETE",
                token,
            }
        );

        return NextResponse.json(result.data, {
            status: result.status,
        });
    } catch {
        return NextResponse.json(
            { success: false, message: "خطا در حذف فیلم." },
            { status: 500 }
        );
    }
}