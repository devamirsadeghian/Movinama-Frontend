export type Genre = {
    id: number;
    name_fa: string;
    name_en: string | null;
    slug: string;
    description: string | null;
    image: string | null;
    is_active: boolean;
    sort_order: number;
};

export type GenresPagination = {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
};

export type GenreMoviesPagination = GenresPagination & {
    from: number | null;
    to: number | null;
    has_more_pages: boolean;
};

export type GenresListResponse = {
    genres: Genre[];
    pagination: GenresPagination;
};

export type GetGenresParams = {
    page?: number;
    perPage?: number;
};

export type GenreApiResponse<T> = {
    success: boolean;
    message: string;
    data: T;
};

export type GenreMovie = {
    id: number;
    title_fa: string;
    title_en: string;
    slug: string;
    poster: string | null;
    release_year: number;
    duration: number;
    imdb_rating: string;
};

export type GenreMoviesResponse = {
    movies: GenreMovie[];
    pagination: GenreMoviesPagination;
};
