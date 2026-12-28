"use client";

//   این کامپوننت چیزی در صفحه نمایش نمی‌دهد. فقط مسئول هماهنگ کردن Redux و localStorage است.

import { useEffect, useRef } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetProfileQuery } from "@/features/auth/api/authApi";

import {
    useGetWatchlistQuery,
    useAddToWatchlistMutation,
} from "../api/watchlistApi";

import {
    hydrateGuestWatchlist,
    setUserWatchlist,
    resetWatchlist,
} from "../store/watchlistSlice";

import {
    selectWatchlistMovies,
    selectWatchlistOwner,
    selectIsWatchlistHydrated,
} from "../store/watchlistSelectors";

import type { WatchlistMovie } from "../types/watchlist.types";

const WATCHLIST_STORAGE_KEY = "movinama_guest_watchlist";

export default function WatchlistPersistence() {
    const dispatch = useAppDispatch();

    const movies = useAppSelector(selectWatchlistMovies);
    const owner = useAppSelector(selectWatchlistOwner);
    const isHydrated = useAppSelector(selectIsWatchlistHydrated);

    // دریافت وضعیت ورود کاربر
    const {
        data: profileResponse,
        isLoading: isProfileLoading,
        isError: isProfileError,
        error: profileError,
    } = useGetProfileQuery();

    const userId = profileResponse?.data?.user?.id;

    const isAuthenticated = Boolean(userId);

    const isUnauthorized =
        isProfileError &&
        "status" in profileError &&
        profileError.status === 401;

    // دریافت لیست کاربر از سرور
    const {
        data: watchlistResponse,
        isLoading: isWatchlistLoading,
        refetch,
    } = useGetWatchlistQuery(undefined, {
        skip: !isAuthenticated,
    });

    const [addToWatchlist] = useAddToWatchlistMutation();

    // جلوگیری از اجرای دوباره عملیات ادغام
    const initializedUserId = useRef<number | null>(null);
    const isProcessing = useRef(false);

    // تشخیص تغییر وضعیت حساب کاربری
    useEffect(() => {
        if (isProfileLoading) return;

        if (isAuthenticated && userId) {
            if (initializedUserId.current !== userId) {
                dispatch(resetWatchlist());
                initializedUserId.current = null;
            }

            return;
        }

        if (isUnauthorized) {
            initializedUserId.current = null;

            const savedWatchlist = localStorage.getItem(
                WATCHLIST_STORAGE_KEY
            );

            let guestMovies: WatchlistMovie[] = [];

            try {
                const parsedMovies = savedWatchlist
                    ? JSON.parse(savedWatchlist)
                    : [];

                if (Array.isArray(parsedMovies)) {
                    guestMovies = parsedMovies;
                }
            } catch {
                guestMovies = [];
            }

            dispatch(hydrateGuestWatchlist(guestMovies));
        }
    }, [
        dispatch,
        isProfileLoading,
        isAuthenticated,
        isUnauthorized,
        userId,
    ]);

    // ادغام لیست مهمان با حساب کاربری
    useEffect(() => {
        if (
            !isAuthenticated ||
            !userId ||
            isWatchlistLoading ||
            !watchlistResponse ||
            initializedUserId.current === userId ||
            isProcessing.current
        ) {
            return;
        }

        const mergeWatchlist = async () => {
            isProcessing.current = true;

            try {
                const savedWatchlist = localStorage.getItem(
                    WATCHLIST_STORAGE_KEY
                );

                if (savedWatchlist) {
                    const guestMovies: WatchlistMovie[] =
                        JSON.parse(savedWatchlist);

                    if (Array.isArray(guestMovies)) {
                        for (const movie of guestMovies) {
                            await addToWatchlist(movie.id).unwrap();
                        }
                    }
                }

                // دریافت لیست نهایی از سرور
                const result = await refetch().unwrap();

                dispatch(setUserWatchlist(result.data.movies));

                // پاک کردن لیست مهمان پس از موفقیت
                localStorage.removeItem(WATCHLIST_STORAGE_KEY);

                initializedUserId.current = userId;
            } catch (error) {
                // در صورت خطا، اطلاعات مهمان را نگه می‌داریم
                console.error("Watchlist synchronization failed:", error);

                dispatch(
                    setUserWatchlist(watchlistResponse.data.movies)
                );

                initializedUserId.current = userId;
            } finally {
                isProcessing.current = false;
            }
        };

        mergeWatchlist();
    }, [
        isAuthenticated,
        userId,
        isWatchlistLoading,
        watchlistResponse,
        addToWatchlist,
        refetch,
        dispatch,
    ]);

    // ذخیره تغییرات لیست مهمان
    useEffect(() => {
        if (!isHydrated || owner !== "guest") return;

        localStorage.setItem(
            WATCHLIST_STORAGE_KEY,
            JSON.stringify(movies)
        );
    }, [movies, owner, isHydrated]);

    return null;
}
