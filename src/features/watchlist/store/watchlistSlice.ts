import {
    createSlice,
    createEntityAdapter,
    type PayloadAction,
} from "@reduxjs/toolkit";

import type { WatchlistMovie } from "../types/watchlist.types";

// مدیریت فیلم‌ها بر اساس id
export const watchlistAdapter = createEntityAdapter<WatchlistMovie>();

const initialState = watchlistAdapter.getInitialState({
    owner: null as "guest" | "user" | null,
    isHydrated: false,
});

const watchlistSlice = createSlice({
    name: "watchlist",
    initialState,

    reducers: {
        // بارگذاری لیست مهمان
        hydrateGuestWatchlist: (
            state,
            action: PayloadAction<WatchlistMovie[]>
        ) => {
            watchlistAdapter.setAll(state, action.payload);

            state.owner = "guest";
            state.isHydrated = true;
        },

        // بارگذاری لیست کاربر از سرور
        setUserWatchlist: (
            state,
            action: PayloadAction<WatchlistMovie[]>
        ) => {
            watchlistAdapter.setAll(state, action.payload);

            state.owner = "user";
            state.isHydrated = true;
        },

        // افزودن فیلم برای مهمان
        addGuestMovie: (
            state,
            action: PayloadAction<WatchlistMovie>
        ) => {
            if (state.owner !== "guest") return;

            watchlistAdapter.addOne(state, action.payload);
        },

        // حذف فیلم برای مهمان
        removeGuestMovie: (
            state,
            action: PayloadAction<number>
        ) => {
            if (state.owner !== "guest") return;

            watchlistAdapter.removeOne(state, action.payload);
        },

        // پاک کردن فیلم‌های لیست
        clearWatchlist: (state) => {
            watchlistAdapter.removeAll(state);
        },

        // بازنشانی کامل وضعیت لیست
        resetWatchlist: () => initialState,



        addUserMovie: (state, action: PayloadAction<WatchlistMovie>) => {
            if (state.owner !== "user") return;

            watchlistAdapter.addOne(state, action.payload);
        },

        removeUserMovie: (state, action: PayloadAction<number>) => {
            if (state.owner !== "user") return;

            watchlistAdapter.removeOne(state, action.payload);
        },
    },
});

export const {
    hydrateGuestWatchlist,
    setUserWatchlist,
    addGuestMovie,
    removeGuestMovie,
    addUserMovie,
    removeUserMovie,
    clearWatchlist,
    resetWatchlist,
} = watchlistSlice.actions;

export default watchlistSlice.reducer;