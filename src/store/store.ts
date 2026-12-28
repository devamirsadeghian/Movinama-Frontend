// ساخت Redux Store

// دو بخش مهم داریم:
// Reducer: اطلاعات کش‌شده API را در Redux نگهداری می‌کند.
// Middleware: وظایف RTK Query مانند مدیریت درخواست‌ها، کش، اشتراک درخواست‌ها و به‌روزرسانی داده‌ها را انجام می‌دهد.
// همچنین به‌جای ساخت یک Store سراسری ثابت، از makeStore استفاده می‌کنیم تا ساخت Store با معماری App Router در Next.js سازگار باشد.


import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./api/baseApi";
import watchlistReducer from "@/features/watchlist/store/watchlistSlice";

export const makeStore = () => {
    return configureStore({
        reducer: {
            [baseApi.reducerPath]: baseApi.reducer,
            watchlist: watchlistReducer,
        },

        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(baseApi.middleware),
    });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];