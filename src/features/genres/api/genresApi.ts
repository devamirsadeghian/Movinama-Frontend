import { baseApi } from "@/store/api/baseApi";


import type {
    Genre,
    GenresListResponse,
    GetGenresParams,
    GenreApiResponse,
    GenreMoviesResponse,
} from "@/features/genres/types/genre.types";


import type {
    CreateGenreInput,
    UpdateGenreInput,
} from "@/features/genres/schemas/genre.schema";


import {
    genreSchema,
    genresListResponseSchema,
    genreMoviesResponseSchema,
} from "@/features/genres/schemas/genre.schema";


// اطلاعات موردنیاز برای ویرایش ژانر
type UpdateGenreData = {
    id: number;
} & UpdateGenreInput;


export const genresApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // دریافت فهرست ژانرها
        getGenres: builder.query<
            GenresListResponse,
            GetGenresParams | void
        >({
            query: (params) => ({
                url: "/admin/genres",
                params: {
                    page: params?.page ?? 1,
                    per_page: params?.perPage ?? 12,
                },
            }),

            transformResponse: (response: GenreApiResponse<GenresListResponse>) => {
                return genresListResponseSchema.parse(response.data);
            },

            providesTags: ["Genres"],
        }),

        // دریافت اطلاعات یک ژانر
        getGenre: builder.query<Genre, number>({
            query: (id) => `/admin/genres/${id}`,

            transformResponse: (response: GenreApiResponse<{ genre: Genre }>) => {
                return genreSchema.parse(response.data.genre);
            },

            providesTags: (_result, _error, id) => [
                { type: "Genres", id },
            ],
        }),

        // ایجاد ژانر
        createGenre: builder.mutation<unknown, CreateGenreInput>({
            query: (body) => ({
                url: "/admin/genres",
                method: "POST",
                body,
            }),

            invalidatesTags: ["Genres"],
        }),

        // ویرایش ژانر
        updateGenre: builder.mutation<unknown, UpdateGenreData>({
            query: ({ id, ...body }) => ({
                url: `/admin/genres/${id}`,
                method: "POST",
                body,
            }),

            invalidatesTags: (_result, _error, { id }) => [
                "Genres",
                { type: "Genres", id },
            ],
        }),

        // حذف ژانر
        deleteGenre: builder.mutation<unknown, number>({
            query: (id) => ({
                url: `/admin/genres/${id}`,
                method: "DELETE",
            }),

            invalidatesTags: ["Genres"],
        }),

        // دریافت فیلم‌های یک ژانر
        getGenreMovies: builder.query<
            GenreMoviesResponse,
            {
                slug: string;
                page?: number;
                perPage?: number;
            }
        >({
            query: ({ slug, page = 1, perPage = 12 }) => ({
                url: `/admin/genres/${encodeURIComponent(slug)}/movies`,
                params: {
                    page,
                    per_page: perPage,
                },
            }),


            transformResponse: (response: GenreApiResponse<GenreMoviesResponse>) => {
                return genreMoviesResponseSchema.parse(response.data);
            },
        }),

    }),
});

export const {
    useGetGenresQuery,
    useGetGenreQuery,
    useCreateGenreMutation,
    useUpdateGenreMutation,
    useDeleteGenreMutation,
    useGetGenreMoviesQuery,
} = genresApi;
