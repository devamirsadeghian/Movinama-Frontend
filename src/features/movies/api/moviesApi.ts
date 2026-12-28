import { baseApi } from "@/store/api/baseApi";

import type {
    MovieDetailsResponse,
    MovieMutationResponse,
    MoviesListResponse,
    MoviesQueryParams,
} from "../types/movie.types";

export const moviesApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getMovies: builder.query<MoviesListResponse, MoviesQueryParams>({
            query: (params) => ({
                url: "/admin/movies",
                method: "GET",
                params,
            }),
            providesTags: ["Movies"],
        }),

        getMovie: builder.query<MovieDetailsResponse, number>({
            query: (id) => ({
                url: `/admin/movies/${id}`,
                method: "GET",
            }),
            providesTags: ["Movies"],
        }),

        createMovie: builder.mutation<
            MovieMutationResponse,
            FormData
        >({
            query: (body) => ({
                url: "/admin/movies",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Movies"],
        }),

        updateMovie: builder.mutation<
            MovieMutationResponse,
            { id: number; body: FormData }
        >({
            query: ({ id, body }) => ({
                url: `/admin/movies/${id}`,
                method: "POST",
                body,
            }),
            invalidatesTags: ["Movies"],
        }),

        deleteMovie: builder.mutation<
            { success: boolean; message: string },
            number
        >({
            query: (id) => ({
                url: `/admin/movies/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Movies"],
        }),
    }),
});

export const {
    useGetMoviesQuery,
    useGetMovieQuery,
    useCreateMovieMutation,
    useUpdateMovieMutation,
    useDeleteMovieMutation,
} = moviesApi;