import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";
import { laravelRequest } from "@/lib/api/laravel";

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function GET(
    request: NextRequest,
    { params }: RouteContext
) {
    const { id } = await params;

    if (!/^\d+$/.test(id) || Number(id) <= 0) {
        return NextResponse.json(
            { message: "شناسه اسلایدر معتبر نیست." },
            { status: 400 }
        );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return NextResponse.json(
            { message: "احراز هویت انجام نشده است." },
            { status: 401 }
        );
    }

    const result = await laravelRequest(`/admin/sliders/${id}`, {
        method: "GET",
        token,
    });

    return NextResponse.json(result.data, {
        status: result.status,
    });
}

export async function POST(
    request: NextRequest,
    { params }: RouteContext
) {
    const { id } = await params;

    if (!/^\d+$/.test(id) || Number(id) <= 0) {
        return NextResponse.json(
            { message: "شناسه اسلایدر معتبر نیست." },
            { status: 400 }
        );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return NextResponse.json(
            { message: "احراز هویت انجام نشده است." },
            { status: 401 }
        );
    }

    const formData = await request.formData();

    const result = await laravelRequest(`/admin/sliders/${id}`, {
        method: "POST",
        token,
        body: formData,
    });

    return NextResponse.json(result.data, {
        status: result.status,
    });
}

export async function DELETE(
    request: NextRequest,
    { params }: RouteContext
) {
    const { id } = await params;

    if (!/^\d+$/.test(id) || Number(id) <= 0) {
        return NextResponse.json(
            { message: "شناسه اسلایدر معتبر نیست." },
            { status: 400 }
        );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
        return NextResponse.json(
            { message: "احراز هویت انجام نشده است." },
            { status: 401 }
        );
    }

    const result = await laravelRequest(`/admin/sliders/${id}`, {
        method: "DELETE",
        token,
    });

    if (result.status === 204) {
        return new NextResponse(null, { status: 204 });
    }

    return NextResponse.json(result.data, {
        status: result.status,
    });
}