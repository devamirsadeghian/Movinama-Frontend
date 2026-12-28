import { baseApi } from "@/store/api/baseApi";
import type {
    Slider,
    SlidersListResponse,
    GetSlidersParams,
    SliderApiResponse,
} from "../types/slider.types";

export const slidersApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getSliders: builder.query<
            SliderApiResponse<SlidersListResponse>,
            GetSlidersParams
        >({
            query: ({ page = 1, perPage = 12 }) => ({
                url: `/admin/sliders?page=${page}&per_page=${perPage}`,
                method: "GET",
            }),
            providesTags: ["Sliders"],
        }),

        getSlider: builder.query<
            SliderApiResponse<{ slider: Slider }>,
            number
        >({
            query: (id) => `/admin/sliders/${id}`,
            providesTags: ["Sliders"],
        }),

        createSlider: builder.mutation<
            SliderApiResponse<{ slider: Slider }>,
            FormData
        >({
            query: (body) => ({
                url: "/admin/sliders",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Sliders"],
        }),

        updateSlider: builder.mutation<
            SliderApiResponse<{ slider: Slider }>,
            { id: number; body: FormData }
        >({
            query: ({ id, body }) => ({
                url: `/admin/sliders/${id}`,
                method: "POST",
                body,
            }),
            invalidatesTags: ["Sliders"],
        }),

        deleteSlider: builder.mutation<
            SliderApiResponse<null>,
            number
        >({
            query: (id) => ({
                url: `/admin/sliders/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Sliders"],
        }),
    }),
});

export const {
    useGetSlidersQuery,
    useGetSliderQuery,
    useCreateSliderMutation,
    useUpdateSliderMutation,
    useDeleteSliderMutation,
} = slidersApi;