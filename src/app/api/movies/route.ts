import { NextRequest, NextResponse } from "next/server";
import { laravelRequest } from "@/lib/api/laravel";
import type { FilmListResponse } from "@/features/films/types/film.types";

export async function GET(request: NextRequest) {
    try {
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

        const result = await laravelRequest<FilmListResponse>(
            `/movies?${query.toString()}`
        );

        if (!result.ok || !result.data) {
            return NextResponse.json(
                result.data ?? {
                    message: "دریافت فهرست فیلم‌ها ناموفق بود.",
                },
                { status: result.ok ? 502 : result.status }
            );
        }

        return NextResponse.json(result.data, {
            status: result.status,
        });
    } catch (error) {
        console.error("Movies Route Handler error:", error);

        return NextResponse.json(
            { message: "خطا در برقراری ارتباط با سرور." },
            { status: 500 }
        );
    }
}