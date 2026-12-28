import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { laravelRequest } from "@/lib/api/laravel";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-cookie";

type RouteContext = {
    params: Promise<{ commentId: string }>;
};

export async function DELETE(
    request: NextRequest,
    { params }: RouteContext
) {
    try {
        const { commentId } = await params;

        if (!/^\d+$/.test(commentId)) {
            return NextResponse.json(
                { message: "شناسه کامنت معتبر نیست." },
                { status: 400 }
            );
        }

        const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;

        const result = await laravelRequest(
            `comments/${commentId}`,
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
            { message: "حذف کامنت با خطا مواجه شد." },
            { status: 500 }
        );
    }
}