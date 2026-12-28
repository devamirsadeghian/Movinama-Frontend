//  - اگر body از نوع FormData باشد، مستقیماً به Laravel ارسال می‌شود.
//  - اگر body یک آبجکت معمولی باشد، به JSON تبدیل می‌شود.
//  - اگر body وجود نداشته باشد، چیزی ارسال نمی‌شود.
//  - هنگام ارسال FormData، هدر Content-Type را دستی تنظیم نمی‌کنیم؛ مرورگر خودش مقدار صحیح همراه با boundary را قرار می‌دهد.

import "server-only";

function getApiBaseUrl(): string {
    const url = process.env.LARAVEL_API_URL;

    if (!url) {
        throw new Error("LARAVEL_API_URL is not configured.");
    }
    return url.replace(/\/+$/, "");
}

type LaravelRequestOptions = {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    token?: string;
    body?: object | FormData;
};

type LaravelApiVersion = `v${number}`;

export async function laravelRequest<T = unknown>(
    endpoint: string,
    options: LaravelRequestOptions = {},
    version: LaravelApiVersion = "v1"
): Promise<{
    data: T | null;
    status: number;
    ok: boolean;
}> {
    const headers = new Headers({
        Accept: "application/json",
    });

    if (options.token) {
        headers.set("Authorization", `Bearer ${options.token}`);
    }

    let body: BodyInit | undefined;

    if (options.body instanceof FormData) {
        body = options.body;
    } else if (options.body !== undefined) {
        headers.set("Content-Type", "application/json");
        body = JSON.stringify(options.body);
    }

    const baseUrl = getApiBaseUrl();
    const path = endpoint.replace(/^\/+/, "");
    const url = `${baseUrl}/${version}/${path}`;

    const response = await fetch(url, {
        method: options.method ?? "GET",
        headers,
        body,
        cache: "no-store",
    });

    const data = await response.json().catch(() => null);

    return {
        data: data as T | null,
        status: response.status,
        ok: response.ok,
    };
}
