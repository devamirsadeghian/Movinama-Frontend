import { baseApi } from "@/store/api/baseApi";

import type {
    FilmListResponse,
    GetFilmsParams,
} from "@/features/films/types/film.types";

export const filmsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getFilms: builder.query<FilmListResponse, GetFilmsParams>({
            query: ({ page = 1, perPage = 12 }) => ({
                url: "/movies",
                params: {
                    page,
                    per_page: perPage,
                },
            }),

            providesTags: ["Movies"],
        }),
    }),
});

export const { useGetFilmsQuery } = filmsApi;