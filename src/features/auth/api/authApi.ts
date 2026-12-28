import { baseApi } from "@/store/api/baseApi";

import type {
    LoginFormData,
    RegisterFormData,
} from "@/features/auth/schemas/auth.schema";

export type AuthUser = {
    id: number;
    name: string | null;
    username: string;
    mobile: string | null;
    email: string | null;
    photo: string | null;
    roles: string[];
    email_verified_at: string | null;
    created_at: string | null;
};

type ApiResponse<T> = {
    success: boolean;
    message: string;
    data: T;
};

type AuthResponse = ApiResponse<{
    user: AuthUser;
}>;

type LogoutResponse = {
    success: boolean;
    message: string;
};

type LoginCredentials = LoginFormData & {
    rememberMe: boolean;
};

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // ورود
        login: builder.mutation<AuthResponse, LoginCredentials>({
            query: (credentials) => ({
                url: "/auth/login",
                method: "POST",
                body: credentials,
            }),
            invalidatesTags: ["User"],
        }),

        // ثبت‌نام
        register: builder.mutation<AuthResponse, RegisterFormData>({
            query: (credentials) => ({
                url: "/auth/register",
                method: "POST",
                body: credentials,
            }),
            invalidatesTags: ["User"],
        }),

        // دریافت اطلاعات کاربر واردشده
        getProfile: builder.query<AuthResponse, void>({
            query: () => ({
                url: "/profile",
                method: "GET",
            }),
            providesTags: ["User"],
        }),

        // ویرایش پروفایل
        updateProfile: builder.mutation<AuthResponse, FormData>({
            query: (formData) => ({
                url: "/profile",
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ["User"],
        }),

        // خروج
        logout: builder.mutation<LogoutResponse, void>({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            invalidatesTags: ["User"],
        }),
    }),
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useGetProfileQuery,
    useUpdateProfileMutation,
    useLogoutMutation,
} = authApi;
