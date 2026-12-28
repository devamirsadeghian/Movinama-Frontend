"use client";

import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";

import {
    addGuestMovie,
    removeGuestMovie,
    addUserMovie,
    removeUserMovie,
} from "../store/watchlistSlice";

import {
    selectIsMovieInWatchlist,
    selectIsWatchlistHydrated,
    selectWatchlistOwner,
} from "../store/watchlistSelectors";

import {
    useAddToWatchlistMutation,
    useRemoveFromWatchlistMutation,
} from "../api/watchlistApi";

import type { WatchlistMovie } from "../types/watchlist.types";

type UseWatchlistProps = {
    movie: WatchlistMovie;
};

export function useWatchlist({ movie }: UseWatchlistProps) {
    const dispatch = useAppDispatch();

    const isHydrated = useAppSelector(selectIsWatchlistHydrated);
    const owner = useAppSelector(selectWatchlistOwner);

    const isInWatchlist = useAppSelector(
        selectIsMovieInWatchlist(movie.id)
    );

    const [addToWatchlist, { isLoading: isAdding }] =
        useAddToWatchlistMutation();

    const [removeFromWatchlist, { isLoading: isRemoving }] =
        useRemoveFromWatchlistMutation();

    // افزودن فیلم
    const addMovie = useCallback(async () => {
        if (!isHydrated) return;

        if (owner === "user") {
            await addToWatchlist(movie.id).unwrap();
            dispatch(addUserMovie(movie));
            return;
        }

        if (owner === "guest") {
            dispatch(addGuestMovie(movie));
        }
    }, [isHydrated, owner, dispatch, movie, addToWatchlist]);



    // حذف فیلم
    const removeMovie = useCallback(async () => {
        if (!isHydrated) return;

        if (owner === "user") {
            await removeFromWatchlist(movie.id).unwrap();
            dispatch(removeUserMovie(movie.id));
            return;
        }

        if (owner === "guest") {
            dispatch(removeGuestMovie(movie.id));
        }
    }, [isHydrated, owner, dispatch, movie.id, removeFromWatchlist]);


    return {
        isInWatchlist,
        addMovie,
        removeMovie,
        isReady: isHydrated && owner !== null,
        isLoading: isAdding || isRemoving,
    };
}
