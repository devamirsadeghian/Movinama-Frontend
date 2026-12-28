import { baseApi } from "@/store/api/baseApi";
import type { AdminDashboardResponse } from "@/features/dashboard/types/dashboard.types";

export const dashboardApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAdminDashboard: builder.query<AdminDashboardResponse, void>({
            query: () => ({
                url: "/admin/dashboard",
                method: "GET",
            }),
        }),
    }),
});

export const { useGetAdminDashboardQuery } = dashboardApi;