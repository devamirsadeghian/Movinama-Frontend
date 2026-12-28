"use client";

import { useState } from "react";
import Link from "next/link";

import {
    useGetMovieCommentsQuery,
    useCreateMovieCommentMutation,
    useDeleteCommentMutation,
} from "@/features/comments/api/commentsApi";

import { useGetProfileQuery } from "@/features/auth/api/authApi";

import type { MovieComment } from "@/features/comments/types/comment.types";

type CommentProps = {
    movieId: number;
};

type CommentItemProps = {
    comment: MovieComment;
    isAdmin: boolean;
    isSubmitting: boolean;
    isDeleting: boolean;
    onReply: (parentId: number, body: string) => Promise<void>;
    onDelete: (commentId: number) => Promise<void>;
};

function CommentItem({
                         comment,
                         isAdmin,
                         isSubmitting,
                         isDeleting,
                         onReply,
                         onDelete,
                     }: CommentItemProps) {
    const [showReplyForm, setShowReplyForm] = useState(false);
    const [replyBody, setReplyBody] = useState("");
    const [error, setError] = useState("");

    const userName = comment.user.username;
    const date = new Date(comment.created_at).toLocaleDateString("fa-IR");

    const hasReplies = (comment.replies?.length ?? 0) > 0;

    async function handleReply() {
        if (replyBody.trim().length < 2) {
            setError("متن پاسخ باید حداقل ۲ کاراکتر باشد.");
            return;
        }

        try {
            setError("");

            await onReply(comment.id, replyBody.trim());

            setReplyBody("");
            setShowReplyForm(false);
        } catch {
            setError("ثبت پاسخ با خطا مواجه شد.");
        }
    }

    return (
        <article className="space-y-4">
            {/* کامنت اصلی */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5 shadow-sm">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-sm font-bold text-white">
                            {userName.charAt(0).toUpperCase()}
                        </div>

                        <span className="font-semibold text-white">
                            {userName}
                        </span>
                    </div>

                    <span className="text-xs text-zinc-500">
                        {date}
                    </span>
                </div>

                <p className="whitespace-pre-wrap text-sm leading-8 text-zinc-300">
                    {comment.body}
                </p>

                {/* دکمه‌های مخصوص ادمین */}
                {isAdmin && (
                    <div className="mt-4 border-t border-white/10 pt-4">
                        <div className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowReplyForm((current) => !current);
                                    setError("");
                                }}
                                className="text-sm font-medium text-red-400 transition hover:text-red-300"
                            >
                                {showReplyForm ? "لغو پاسخ" : "پاسخ به این نظر"}
                            </button>

                            <button
                                type="button"
                                onClick={() => onDelete(comment.id)}
                                disabled={isDeleting}
                                className="text-sm font-medium text-zinc-400 transition hover:text-red-400 disabled:opacity-50"
                            >
                                {isDeleting ? "در حال حذف..." : "حذف کامنت"}
                            </button>
                        </div>

                        {/* فرم پاسخ ادمین */}
                        {showReplyForm && (
                            <div className="mt-4 space-y-3">
                                <textarea
                                    value={replyBody}
                                    onChange={(event) => {
                                        setReplyBody(event.target.value);
                                        setError("");
                                    }}
                                    rows={3}
                                    maxLength={5000}
                                    placeholder="پاسخ خود را بنویسید..."
                                    className="w-full resize-y rounded-xl border border-white/10 bg-zinc-800 p-4 text-sm leading-7 text-white outline-none transition placeholder:text-zinc-500 focus:border-red-500"
                                />

                                {error && (
                                    <p className="text-sm text-red-400">
                                        {error}
                                    </p>
                                )}

                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-xs text-zinc-500">
                                        {replyBody.length}/5000
                                    </span>

                                    <button
                                        type="button"
                                        onClick={handleReply}
                                        disabled={isSubmitting}
                                        className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {isSubmitting
                                            ? "در حال ارسال..."
                                            : "ارسال پاسخ"}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* پاسخ‌های کامنت */}
            {hasReplies && (
                <div className="relative mr-5 space-y-3 border-r-2 border-red-500/40 pr-5 sm:mr-8 sm:pr-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-red-400">
                        <span>↳</span>
                        <span>پاسخ به این نظر</span>
                    </div>

                    {(comment.replies ?? []).map((reply) => {
                        const replyUserName = reply.user.username;
                        const replyDate = new Date(
                            reply.created_at
                        ).toLocaleDateString("fa-IR");

                        return (
                            <div
                                key={reply.id}
                                className="rounded-2xl border border-red-500/20 bg-zinc-800/80 p-4 shadow-sm"
                            >
                                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-500/15 text-sm font-bold text-red-400">
                                            {replyUserName.charAt(0).toUpperCase()}
                                        </div>

                                        <span className="font-semibold text-white">
                                            {replyUserName}
                                        </span>

                                        <span className="rounded-md bg-red-500/15 px-2 py-1 text-[10px] font-medium text-red-400">
                                            پاسخ ادمین
                                        </span>
                                    </div>

                                    <span className="text-xs text-zinc-500">
                                        {replyDate}
                                    </span>
                                </div>

                                <p className="whitespace-pre-wrap text-sm leading-8 text-zinc-300">
                                    {reply.body}
                                </p>

                                {/* حذف پاسخ توسط ادمین */}
                                {isAdmin && (
                                    <button
                                        type="button"
                                        onClick={() => onDelete(reply.id)}
                                        disabled={isDeleting}
                                        className="mt-3 text-xs font-medium text-zinc-400 transition hover:text-red-400 disabled:opacity-50"
                                    >
                                        {isDeleting
                                            ? "در حال حذف..."
                                            : "حذف پاسخ"}
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </article>
    );
}

export default function Comment({ movieId }: CommentProps) {
    const [page, setPage] = useState(1);
    const [commentBody, setCommentBody] = useState("");
    const [formError, setFormError] = useState("");
    const [formSuccess, setFormSuccess] = useState("");

    const {
        data,
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useGetMovieCommentsQuery({
        movieId,
        page,
        per_page: 12,
    });

    const {
        data: profileResponse,
        isLoading: isProfileLoading,
    } = useGetProfileQuery();

    const [createMovieComment, { isLoading: isSubmitting }] =
        useCreateMovieCommentMutation();

    const [deleteComment, { isLoading: isDeleting }] =
        useDeleteCommentMutation();

    const user = profileResponse?.data?.user;

    const isAuthenticated = Boolean(user?.id);
    const isAdmin = user?.roles?.includes("admin") ?? false;

    const comments = data?.data?.comments ?? [];
    const pagination = data?.data?.pagination;

    async function handleSubmitComment() {
        if (commentBody.trim().length < 2) {
            setFormError("متن نظر باید حداقل ۲ کاراکتر باشد.");
            return;
        }

        try {
            setFormError("");
            setFormSuccess("");

            await createMovieComment({
                movieId,
                body: commentBody.trim(),
            }).unwrap();

            setCommentBody("");

            setFormSuccess(
                "نظر شما ثبت شد و پس از تأیید نمایش داده می‌شود."
            );

            if (page === 1) {
                await refetch();
            } else {
                setPage(1);
            }
        } catch {
            setFormError("ثبت نظر با خطا مواجه شد. دوباره تلاش کنید.");
        }
    }

    async function handleReply(parentId: number, body: string) {
        await createMovieComment({
            movieId,
            body,
            parent_id: parentId,
        }).unwrap();

        await refetch();
    }

    async function handleDeleteComment(commentId: number) {
        const confirmed = window.confirm(
            "آیا از حذف این کامنت اطمینان دارید؟"
        );

        if (!confirmed) return;

        try {
            await deleteComment(commentId).unwrap();
            await refetch();
        } catch {
            alert("حذف کامنت با خطا مواجه شد.");
        }
    }

    return (
        <section dir="rtl" className="mt-14 space-y-7">
            <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-white">
                    نظرات کاربران
                </h2>

                <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-400">
                    {pagination?.total ?? 0} نظر
                </span>
            </div>

            {/* فرم ثبت کامنت */}
            {!isProfileLoading && (
                <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">
                    <h3 className="mb-4 font-semibold text-white">
                        نظر شما درباره این فیلم
                    </h3>

                    {isAuthenticated ? (
                        <div className="space-y-3">
                            <textarea
                                value={commentBody}
                                onChange={(event) => {
                                    setCommentBody(event.target.value);
                                    setFormError("");
                                    setFormSuccess("");
                                }}
                                rows={4}
                                maxLength={5000}
                                placeholder="نظر خود را درباره این فیلم بنویسید..."
                                className="w-full resize-y rounded-xl border border-white/10 bg-zinc-800 p-4 text-sm leading-8 text-white outline-none transition placeholder:text-zinc-500 focus:border-red-500"
                            />

                            {formError && (
                                <p className="text-sm text-red-400">
                                    {formError}
                                </p>
                            )}

                            {formSuccess && (
                                <p className="text-sm text-green-400">
                                    {formSuccess}
                                </p>
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="text-xs text-zinc-500">
                                    {commentBody.length}/5000
                                </span>

                                <button
                                    type="button"
                                    onClick={handleSubmitComment}
                                    disabled={isSubmitting}
                                    className="rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isSubmitting
                                        ? "در حال ارسال..."
                                        : "ثبت دیدگاه"}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm leading-8 text-zinc-400">
                            برای ثبت نظر ابتدا وارد حساب کاربری خود شوید.{" "}
                            <Link
                                href="/login"
                                className="font-semibold text-red-400 hover:text-red-300"
                            >
                                ورود به حساب
                            </Link>
                        </p>
                    )}
                </div>
            )}

            {/* وضعیت دریافت کامنت‌ها */}
            {isLoading && (
                <p className="rounded-xl bg-zinc-900 p-5 text-center text-sm text-zinc-400">
                    در حال دریافت نظرات...
                </p>
            )}

            {isError && (
                <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-center text-sm text-red-400">
                    دریافت نظرات با خطا مواجه شد.
                </p>
            )}

            {!isLoading && !isError && comments.length === 0 && (
                <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8 text-center">
                    <p className="text-zinc-400">
                        هنوز نظری برای این فیلم ثبت نشده است.
                    </p>
                </div>
            )}

            {/* لیست کامنت‌ها */}
            {comments.length > 0 && (
                <>
                    <div className="space-y-6">
                        {comments.map((comment) => (
                            <CommentItem
                                key={comment.id}
                                comment={comment}
                                isAdmin={isAdmin}
                                isSubmitting={isSubmitting}
                                isDeleting={isDeleting}
                                onReply={handleReply}
                                onDelete={handleDeleteComment}
                            />
                        ))}
                    </div>

                    {/* صفحه‌بندی */}
                    {pagination && pagination.last_page > 1 && (
                        <div className="flex items-center justify-center gap-4 pt-5">
                            <button
                                type="button"
                                disabled={page === 1 || isFetching}
                                onClick={() =>
                                    setPage((current) => current - 1)
                                }
                                className="rounded-lg bg-zinc-800 px-5 py-2.5 text-sm text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                قبلی
                            </button>

                            <span className="text-sm text-zinc-400">
                                صفحه {pagination.current_page} از{" "}
                                {pagination.last_page}
                            </span>

                            <button
                                type="button"
                                disabled={
                                    page >= pagination.last_page || isFetching
                                }
                                onClick={() =>
                                    setPage((current) => current + 1)
                                }
                                className="rounded-lg bg-zinc-800 px-5 py-2.5 text-sm text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                بعدی
                            </button>
                        </div>
                    )}

                    {isFetching && !isLoading && (
                        <p className="text-center text-xs text-zinc-500">
                            در حال دریافت اطلاعات...
                        </p>
                    )}
                </>
            )}
        </section>
    );
}