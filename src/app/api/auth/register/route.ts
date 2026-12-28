import { NextRequest, NextResponse } from "next/server";

import { laravelRequest } from "@/lib/api/laravel";
import { setAuthCookie } from "@/lib/auth/auth-cookie";
import { registerSchema } from "@/features/auth/schemas/auth.schema";

type RegisterResponse = {
    success: boolean;
    message: string;
    data?: {
        user: {
            id: number;
            username: string;
            name: string | null;
            email: string | null;
            mobile: string | null;
            photo: string | null;
        };
        token: string;
    };
    errors?: Record<string, string[]>;
};

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const validation = registerSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    success: false,
                    message: "اطلاعات ثبت‌نام معتبر نیست.",
                    errors: validation.error.flatten().fieldErrors,
                },
                { status: 422 }
            );
        }

        const { username, password } = validation.data;

        const result = await laravelRequest<RegisterResponse>(
            "/register",
            {
                method: "POST",
                body: {
                    username,
                    password,
                },
            }
        );

        if (!result.ok || !result.data?.data?.token) {
            return NextResponse.json(
                result.data ?? {
                    success: false,
                    message: "ارتباط با سرور برقرار نشد.",
                },
                { status: result.ok ? 502 : result.status }
            );
        }

        const { token, user } = result.data.data;

        const response = NextResponse.json(
            {
                success: true,
                message: result.data.message,
                data: {
                    user,
                },
            },
            { status: 201 }
        );

        setAuthCookie(response, token);

        return response;

    } catch (error) {
        console.error("Laravel API connection error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "خطا در برقراری ارتباط با سرور.",
            },
            { status: 500 }
        );
    }
}
