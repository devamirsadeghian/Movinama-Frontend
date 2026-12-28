export type UserRole = string;

export type AdminUser = {
    id: number;
    name: string | null;
    username: string;
    mobile: string | null;
    email: string | null;
    photo: string | null;
    roles: UserRole[];
    email_verified_at: string | null;
    created_at: string | null;
};

export type UsersPagination = {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    has_more_pages: boolean;
};

export type UsersListResponse = {
    success: boolean;
    message: string;
    data: {
        users: AdminUser[];
        pagination: UsersPagination;
    };
};

export type GetUsersParams = {
    page?: number;
    perPage?: number;
};