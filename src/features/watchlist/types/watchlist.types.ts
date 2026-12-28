export type WatchlistMovie = {
    id: number;
    title_fa: string;
    title_en: string;
    slug: string;
    poster: string | null;
    release_year: number | null;
    duration: number | null;
    imdb_rating: string | null;
};

export type WatchlistResponse = {
    success: boolean;
    message: string;
    data: {
        movies: WatchlistMovie[];
    };
};

export type WatchlistMutationResponse = {
    success: boolean;
    message: string;
    data: unknown;
};