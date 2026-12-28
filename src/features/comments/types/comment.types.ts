export type CommentUser = {
    id: number;
    name: string | null;
    username: string;
};

export type MovieComment = {
    id: number;
    body: string;
    user: CommentUser;
    replies: MovieComment[];
    created_at: string;
};

export type CommentsPagination = {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    has_more_pages: boolean;
};

export type MovieCommentsResponse = {
    success: boolean;
    message: string;
    data: {
        comments: MovieComment[];
        pagination: CommentsPagination;
    };
};