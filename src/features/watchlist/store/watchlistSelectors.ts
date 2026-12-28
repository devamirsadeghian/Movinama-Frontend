import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "@/store/store";
import { watchlistAdapter } from "./watchlistSlice";

// Selectorهای Entity Adapter
const adapterSelectors = watchlistAdapter.getSelectors<RootState>(
    (state) => state.watchlist
);

// دریافت تمام فیلم‌ها
export const selectWatchlistMovies = adapterSelectors.selectAll;

// دریافت تعداد فیلم‌ها
export const selectWatchlistCount = adapterSelectors.selectTotal;

// دریافت فیلم با شناسه
export const selectWatchlistMovieById = adapterSelectors.selectById;

// بررسی آماده بودن اطلاعات
export const selectIsWatchlistHydrated = (state: RootState) =>
    state.watchlist.isHydrated;

// دریافت نوع مالک لیست
export const selectWatchlistOwner = (state: RootState) =>
    state.watchlist.owner;

// بررسی وجود فیلم در لیست
export const selectIsMovieInWatchlist = (movieId: number) =>
    createSelector(
        [(state: RootState) => state.watchlist.entities],
        (entities) => Boolean(entities[movieId])
    );
