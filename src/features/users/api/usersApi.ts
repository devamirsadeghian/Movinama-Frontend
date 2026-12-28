import { baseApi } from "@/store/api/baseApi";
import type {
    GetUsersParams,
    AdminUser,
    UsersListResponse,
} from "@/features/users/types/user.types";


import type {
    CreateUserInput,
    UpdateUserInput,
} from "@/features/users/schemas/user.schema";

type UserResponse = {
    success: boolean;
    message: string;
    data: AdminUser | { user: AdminUser };
};

type CreateUserData = Omit<CreateUserInput, "photo">;

type UpdateUserData = {
    id: number;
} & Omit<UpdateUserInput, "photo">;



export const usersApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // دریافت اطلاعات یک کاربر
        getUser: builder.query<AdminUser, number>({
            query: (id) => `/admin/users/${id}`,
            transformResponse: (response: UserResponse) => {
                if ("user" in response.data) {
                    return response.data.user;
                }

                return response.data;
            },
            providesTags: (_result, _error, id) => [
                { type: "User", id },
            ],
        }),


        // دریافت فهرست کاربران
        getUsers: builder.query<UsersListResponse, GetUsersParams>({
            query: ({ page = 1, perPage = 12 }) => ({
                url: "/admin/users",
                params: { page, per_page: perPage },
            }),
            providesTags: ["Users"],
        }),


        // ایجاد کاربر
        createUser: builder.mutation<unknown, CreateUserData>({
            query: (body) => ({
                url: "/admin/users",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Users"],
        }),


        // ویرایش کاربر
        updateUser: builder.mutation<unknown, UpdateUserData>({
            query: ({ id, ...body }) => ({
                url: `/admin/users/${id}`,
                method: "POST",
                body: {
                    ...body,
                    password_confirmation:
                        body.password_confirmation ?? undefined,
                },
            }),
            invalidatesTags: (_result, _error, { id }) => [
                "Users",
                { type: "User", id },
            ],
        }),


        // حذف کاربر
        deleteUser: builder.mutation<unknown, number>({
            query: (id) => ({
                url: `/admin/users/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Users"],
        }),
    }),
});


export const {
    useGetUserQuery,
    useGetUsersQuery,
    useDeleteUserMutation,
    useUpdateUserMutation,
    useCreateUserMutation
} = usersApi;
