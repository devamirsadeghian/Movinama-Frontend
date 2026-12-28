import { NextRequest, NextResponse } from "next/server";
import { laravelRequest } from "@/lib/api/laravel";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";

type Context = {
    params: Promise<{ id: string }>;
};

async function getToken(request: NextRequest) {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return null;
    }

    return token;
}

export async function GET(request: NextRequest, context: Context) {
    try {
        const token = await getToken(request);
        if (!token) {
            return NextResponse.json(
                { success: false, message: "ابتدا وارد حساب کاربری شوید." },
                { status: 401 }
            );
        }

        const { id } = await context.params;

        if (!/^\d+$/.test(id)) {
            return NextResponse.json(
                { success: false, message: "شناسه کاربر نامعتبر است." },
                { status: 400 }
            );
        }

        const result = await laravelRequest(`/admin/users/${id}`, { token });

        return NextResponse.json(
            result.data ?? {
                success: false,
                message: "دریافت اطلاعات کاربر ناموفق بود.",
            },
            { status: result.status }
        );
    } catch (error) {
        console.error("Get User Error:", error);

        return NextResponse.json(
            { success: false, message: "خطا در ارتباط با سرور." },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest, context: Context) {
    try {
        const token = await getToken(request);
        if (!token) {
            return NextResponse.json(
                { success: false, message: "ابتدا وارد حساب کاربری شوید." },
                { status: 401 }
            );
        }

        const { id } = await context.params;

        if (!/^\d+$/.test(id)) {
            return NextResponse.json(
                { success: false, message: "شناسه کاربر نامعتبر است." },
                { status: 400 }
            );
        }

        const body = await request.json();

        const result = await laravelRequest(
            `/admin/users/${id}`,
            {
                method: "POST",
                token,
                body,
            }
        );

        return NextResponse.json(
            result.data ?? {
                success: false,
                message: "ویرایش کاربر ناموفق بود.",
            },
            { status: result.status }
        );
    } catch (error) {
        console.error("Update User Error:", error);

        return NextResponse.json(
            { success: false, message: "خطا در ارتباط با سرور." },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest, context: Context) {
    try {
        const token = await getToken(request);
        if (!token) {
            return NextResponse.json(
                { success: false, message: "ابتدا وارد حساب کاربری شوید." },
                { status: 401 }
            );
        }

        const { id } = await context.params;

        if (!/^\d+$/.test(id)) {
            return NextResponse.json(
                { success: false, message: "شناسه کاربر نامعتبر است." },
                { status: 400 }
            );
        }

        const result = await laravelRequest(
            `/admin/users/${id}`,
            {
                method: "DELETE",
                token,
            }
        );

        return NextResponse.json(
            result.data ?? { success: result.ok },
            { status: result.status }
        );
    } catch (error) {
        console.error("Delete User Error:", error);

        return NextResponse.json(
            { success: false, message: "خطا در ارتباط با سرور." },
            { status: 500 }
        );
    }
}