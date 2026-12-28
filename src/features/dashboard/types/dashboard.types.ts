export type DashboardStatistics = {
    users_count: number;
    movies_count: number;
    active_sliders_count: number;
    genres_count: number;
};

export type DashboardUser = {
    id: number;
    username: string;
    name: string | null;
    created_at: string;
};

export type DashboardMovie = {
    id: number;
    title_fa: string;
    title_en: string;
    slug: string;
    poster: string | null;
    status: "draft" | "published" | "archived";
    created_at: string;
};

export type AdminDashboardResponse = {
    success: boolean;
    message: string;
    data: {
        statistics: DashboardStatistics;
        latest_users: DashboardUser[];
        latest_movies: DashboardMovie[];
    };
};