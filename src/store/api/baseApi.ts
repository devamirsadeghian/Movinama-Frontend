// تنظیمات اصلی RTK Query

//  - createApi: هسته RTK Query را ایجاد می‌کند.
//  - reducerPath: نام بخشی است که اطلاعات API در Redux Store نگهداری می‌شود.
//  - baseUrl: آدرس پایه درخواست‌های داخلی Next.js است.
//  - credentials: "include": ارسال کوکی‌ها را برای درخواست‌ها فعال می‌کند.
//  - tagTypes: نوع برچسب‌هایی را تعریف می‌کند که برای مدیریت کش استفاده می‌کنیم.
//  - endpoints: () => ({}): فعلاً endpointای در این فایل تعریف نمی‌کنیم؛ هر Feature


import {
    createApi,
    fetchBaseQuery,
    type BaseQueryFn,
    type FetchArgs,
    type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import { toast } from "react-toastify";

const baseQuery = fetchBaseQuery({
    baseUrl: "/api",
    credentials: "include",
});

const baseQueryWithErrorHandling: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    const result = await baseQuery(args, api, extraOptions);

    if (result.error) {
        const error = result.error;
        const data = error.data as { message?: string } | undefined;

        if (error.status === "FETCH_ERROR") {
            toast.error("ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید.");
        } else if (error.status === "TIMEOUT_ERROR") {
            toast.error("زمان انتظار برای پاسخ سرور به پایان رسید.");
        } else if (error.status === 403) {
            toast.error(data?.message || "شما اجازه دسترسی به این بخش را ندارید.");
        } else if (typeof error.status === "number" && error.status >= 500) {
            toast.error(data?.message || "خطایی در سرور رخ داده است.");
        }
    }

    return result;
};

export const baseApi = createApi({
    reducerPath: "api",

    baseQuery: baseQueryWithErrorHandling,

    tagTypes: [
        "User",
        "Movies",
        "Users",
        "Genres",
        "Sliders",
        "Watchlist",
    ],

    endpoints: () => ({}),
});

