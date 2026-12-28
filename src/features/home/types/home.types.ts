
export type HomeSlider = {
    id: number;
    title: string;
    subtitle: string | null;
    image: string;
    movie_id: number | null;
    movie_slug: string | null;
    position: number;
    is_active: boolean;
};

export type HomeMovie = {
    id: number;
    title_fa: string;
    title_en: string;
    slug: string;
    poster: string | null;
    release_year: number | null;
    duration: number | null;
    imdb_rating: string | null;
};

export type HomeResponse = {
    success: boolean;
    message: string;
    data: {
        sliders: HomeSlider[];
        most_viewed_movies: HomeMovie[];
        latest_movies: HomeMovie[];
        featured_movies: HomeMovie[];
    };
};
