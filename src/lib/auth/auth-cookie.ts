import "server-only";
import type { NextResponse } from "next/server";

export const AUTH_COOKIE_NAME = "movinama_token";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

export function setAuthCookie(
    response: NextResponse,
    token: string,
    rememberMe = true
): void {
    response.cookies.set({
        name: AUTH_COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        ...(rememberMe ? { maxAge: COOKIE_MAX_AGE } : {}),
    });
}

export function clearAuthCookie(response: NextResponse): void {
    response.cookies.set({
        name: AUTH_COOKIE_NAME,
        value: "",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
    });
}