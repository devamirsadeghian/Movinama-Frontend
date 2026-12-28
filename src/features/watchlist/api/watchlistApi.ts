import { baseApi } from "@/store/api/baseApi";

import type {
    WatchlistResponse,
    WatchlistMutationResponse,
} from "../types/watchlist.types";

export const watchlistApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // دریافت لیست تماشای کاربر
        getWatchlist: builder.query<WatchlistResponse, void>({
            query: () => ({
                url: "/watchlist",
                method: "GET",
            }),
            providesTags: ["Watchlist"],
        }),

        // اضافه کردن فیلم
        addToWatchlist: builder.mutation<
            WatchlistMutationResponse,
            number
        >({
            query: (movieId) => ({
                url: "/watchlist",
                method: "POST",
                body: {
                    movie_id: movieId,
                },
            }),
            invalidatesTags: ["Watchlist"],
        }),

        // حذف فیلم
        removeFromWatchlist: builder.mutation<
            WatchlistMutationResponse,
            number
        >({
            query: (movieId) => ({
                url: `/watchlist/${movieId}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Watchlist"],
        }),
    }),
});

export const {
    useGetWatchlistQuery,
    useAddToWatchlistMutation,
    useRemoveFromWatchlistMutation,
} = watchlistApi;
