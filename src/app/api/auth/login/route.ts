import { NextRequest, NextResponse } from "next/server";
import { laravelRequest } from "@/lib/api/laravel";
import { setAuthCookie } from "@/lib/auth/auth-cookie";
import { loginSchema } from "@/features/auth/schemas/auth.schema";

type LoginResponse = {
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
};

export async function POST(request: NextRequest) {
    try {
        const body: unknown = await request.json();

        const validation = loginSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    success: false,
                    message: "اطلاعات واردشده معتبر نیست.",
                    errors: validation.error.flatten().fieldErrors,
                },
                { status: 422 }
            );
        }

        const rememberMe =
            typeof body === "object" &&
            body !== null &&
            "rememberMe" in body &&
            typeof body.rememberMe === "boolean"
                ? body.rememberMe
                : true;

        const result = await laravelRequest<LoginResponse>("/login", {
            method: "POST",
            body: validation.data,
        });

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

        const response = NextResponse.json({
            success: true,
            message: result.data.message,
            data: { user },
        });

        setAuthCookie(response, token, rememberMe);

        return response;
    } catch (error) {
        console.error("Login Route Handler error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "خطا در برقراری ارتباط با سرور.",
            },
            { status: 500 }
        );
    }
}