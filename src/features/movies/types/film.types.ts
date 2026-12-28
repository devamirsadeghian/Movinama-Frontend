export interface Film {
    id: number;
    title_fa: string;
    title_en: string;
    slug: string;
    poster: string | null;
    release_year: number | null;
    duration: number | null;
    imdb_rating: string | null;
}

export type FilmsResponse = {
    data: Film[];
    meta: {
        current_page: number;
        from: number | null;
        last_page: number;
        per_page: number;
        to: number | null;
        total: number;
    };
};

// اطلاعات کارگردان
export interface FilmDirector {
    id: number;
    name: string;
}

// اطلاعات بازیگر
export interface FilmActor {
    id: number;
    name: string;
}

// اطلاعات کامل فیلم از API جزئیات
export interface FilmDetails {
    id: number;
    title_fa: string;
    title_en: string;
    slug: string;
    poster: string | null;
    video_url: string | null;
    release_year: number | null;
    duration: number | null;
    imdb_rating: string | null;
    description: string | null;
    director: FilmDirector | null;
    actors: FilmActor[];
}


// پاسخ API جزئیات فیلم
export interface FilmDetailsResponse {
    data: FilmDetails;
}
