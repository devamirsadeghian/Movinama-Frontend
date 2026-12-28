export type Film = {
    id: number;
    title_fa: string;
    title_en: string;
    slug: string;
    poster: string | null;
    release_year: number | null;
    duration: number | null;
    imdb_rating: string | null;
};

export type PaginationLink = {
    url: string | null;
    label: string;
    page: number | null;
    active: boolean;
};

export type FilmPaginationMeta = {
    current_page: number;
    from: number | null;
    last_page: number;
    links: PaginationLink[];
    path: string;
    per_page: number;
    to: number | null;
    total: number;
};

export type FilmListResponse = {
    data: Film[];
    links: {
        first: string | null;
        last: string | null;
        prev: string | null;
        next: string | null;
    };
    meta: FilmPaginationMeta;
};

export type GetFilmsParams = {
    page?: number;
    perPage?: number;
};