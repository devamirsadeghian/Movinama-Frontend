export type MovieStatus = "draft" | "published" | "archived";

export type MovieDirector = {
    id: number;
    name: string;
};

export type MovieGenre = {
    id: number;
    name_fa: string;
    name_en: string | null;
};

export type MovieActor = {
    id: number;
    name: string;
};

export type Movie = {
    id: number;
    title_fa: string;
    title_en: string;
    slug: string;
    description: string | null;
    poster: string | null;
    backdrop: string | null;
    trailer_url: string | null;
    video_url: string | null;
    release_year: number | null;
    duration: number | null;

    imdb: {
        id: string | null;
        rating: string | null;
    };

    age_rating: string | null;
    status: MovieStatus;
    is_featured: boolean;
    views_count: number;

    director: MovieDirector | null;
    genres: MovieGenre[];
    actors: MovieActor[];

    created_at: string;
    updated_at: string;
    deleted_at: string | null;
};

export type MoviesPagination = {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    has_more_pages: boolean;
};

export type MoviesListResponse = {
    success: boolean;
    message: string;
    data: {
        movies: Movie[];
        pagination: MoviesPagination;
    };
};

export type MovieDetailsResponse = {
    success: boolean;
    message: string;
    data: {
        movie: Movie;
    };
};

export type MovieMutationResponse = {
    success: boolean;
    message: string;
    data: {
        movie: Movie;
    };
};

export type MoviesQueryParams = {
    search?: string;
    status?: MovieStatus;
    genre?: string;
    year?: number;
    per_page?: number;
    page?: number;
};
