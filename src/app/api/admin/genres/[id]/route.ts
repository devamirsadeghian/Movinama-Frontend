import { NextRequest, NextResponse } from "next/server";
import { laravelRequest } from "@/lib/api/laravel";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";

type Context = {
    params: Promise<{
        id: string;
    }>;
};

function getToken(request: NextRequest) {
    return request.cookies.get(AUTH_COOKIE_NAME)?.value;
}

function unauthorizedResponse() {
    return NextResponse.json(
        {
            success: false,
            message: "ابتدا وارد حساب کاربری شوید.",
        },
        { status: 401 }
    );
}

// دریافت اطلاعات یک ژانر
export async function GET(request: NextRequest, context: Context) {
    try {
        const token = getToken(request);

        if (!token) {
            return unauthorizedResponse();
        }

        const { id } = await context.params;

        if (!/^\d+$/.test(id) || Number(id) <= 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "شناسه ژانر معتبر نیست.",
                },
                { status: 400 }
            );
        }

        const result = await laravelRequest(`/admin/genres/${id}`, {
            method: "GET",
            token,
        });

        return NextResponse.json(
            result.data ?? {
                success: false,
                message: "دریافت اطلاعات ژانر ناموفق بود.",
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

// ویرایش ژانر
export async function POST(request: NextRequest, context: Context) {
    try {
        const token = getToken(request);

        if (!token) {
            return unauthorizedResponse();
        }

        const { id } = await context.params;

        if (!/^\d+$/.test(id) || Number(id) <= 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "شناسه ژانر معتبر نیست.",
                },
                { status: 400 }
            );
        }

        const body = await request.json();

        const result = await laravelRequest(`/admin/genres/${id}`, {
            method: "POST",
            token,
            body,
        });

        return NextResponse.json(
            result.data ?? {
                success: false,
                message: "ویرایش ژانر ناموفق بود.",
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

// حذف ژانر
export async function DELETE(request: NextRequest, context: Context) {
    try {
        const token = getToken(request);

        if (!token) {
            return unauthorizedResponse();
        }

        const { id } = await context.params;

        if (!/^\d+$/.test(id) || Number(id) <= 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "شناسه ژانر معتبر نیست.",
                },
                { status: 400 }
            );
        }

        const result = await laravelRequest(`/admin/genres/${id}`, {
            method: "DELETE",
            token,
        });

        return NextResponse.json(
            result.data ?? {
                success: false,
                message: "حذف ژانر ناموفق بود.",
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