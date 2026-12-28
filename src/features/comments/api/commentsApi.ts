import { baseApi } from "@/store/api/baseApi";
import type { MovieCommentsResponse } from "../types/comment.types";

type CreateCommentRequest = {
    movieId: number;
    body: string;
    parent_id?: number;
};

type CreateCommentResponse = {
    success: boolean;
    message: string;
    data: {
        comment: MovieComment;
    };
};

import type { MovieComment } from "../types/comment.types";

export const commentsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getMovieComments: builder.query<
            MovieCommentsResponse,
            { movieId: number; page?: number; per_page?: number }
        >({
            query: ({ movieId, page = 1, per_page = 12 }) => ({
                url: `/movies/${movieId}/comments`,
                method: "GET",
                params: { page, per_page },
            }),
        }),

        createMovieComment: builder.mutation<
            CreateCommentResponse,
            CreateCommentRequest
        >({
            query: ({ movieId, body, parent_id }) => ({
                url: `/movies/${movieId}/comments`,
                method: "POST",
                body: {
                    body,
                    ...(parent_id !== undefined ? { parent_id } : {}),
                },
            }),
        }),

        deleteComment: builder.mutation<
            { success: boolean; message: string },
            number
        >({
            query: (commentId) => ({
                url: `/comments/${commentId}`,
                method: "DELETE",
            }),
        }),
    }),
});

export const {
    useGetMovieCommentsQuery,
    useCreateMovieCommentMutation,
    useDeleteCommentMutation,
} = commentsApi;