import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";
import { laravelRequest } from "@/lib/api/laravel";

export async function GET(request: NextRequest) {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return NextResponse.json(
            { message: "احراز هویت انجام نشده است." },
            { status: 401 }
        );
    }

    const searchParams = request.nextUrl.searchParams;
    const page = searchParams.get("page") ?? "1";
    const perPage = searchParams.get("per_page") ?? "12";

    const result = await laravelRequest(
        `/admin/sliders?page=${page}&per_page=${perPage}`,
        {
            method: "GET",
            token,
        }
    );

    return NextResponse.json(result.data, {
        status: result.status,
    });
}

export async function POST(request: NextRequest) {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return NextResponse.json(
            { message: "احراز هویت انجام نشده است." },
            { status: 401 }
        );
    }

    const formData = await request.formData();

    const result = await laravelRequest("/admin/sliders", {
        method: "POST",
        token,
        body: formData,
    });

    return NextResponse.json(result.data, {
        status: result.status,
    });
}