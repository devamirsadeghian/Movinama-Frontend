export type SliderMovie = {
    id: number;
    title: string | null;
    slug: string;
};

export type Slider = {
    id: number;
    title: string;
    subtitle: string | null;
    image: string;
    movie_id: number | null;
    movie_slug: string | null;
    movie: SliderMovie | null;
    position: number;
    is_active: boolean;
    starts_at: string | null;
    ends_at: string | null;
    created_at: string;
};

export type SliderPagination = {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    has_more_pages: boolean;
};

export type SlidersListResponse = {
    sliders: Slider[];
    pagination: SliderPagination;
};

export type GetSlidersParams = {
    page?: number;
    perPage?: number;
};

export type SliderApiResponse<T> = {
    success: boolean;
    message: string;
    data: T;
};