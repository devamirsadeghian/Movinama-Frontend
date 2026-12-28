// اتصال Store به React

"use client";

import { useState } from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "./store";
import WatchlistPersistence from "@/features/watchlist/components/WatchlistPersistence";

export default function StoreProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [store] = useState<AppStore>(() => makeStore());

    return (
        <Provider store={store}>

            {/*  این کامپوننت چیزی در صفحه نمایش نمی‌دهد. فقط مسئول هماهنگ کردن Redux و localStorage است.   */}
            <WatchlistPersistence />
            {children}
        </Provider>
    );
}
