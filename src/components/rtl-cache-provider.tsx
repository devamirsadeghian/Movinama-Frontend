"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { prefixer } from "stylis";
import rtlPlugin from "@mui/stylis-plugin-rtl";

export default function RTLCacheProvider({children,}: { children: React.ReactNode; }) {
    return (
        <AppRouterCacheProvider
            options={{
                enableCssLayer: true,
                key: "muirtl",
                stylisPlugins: [prefixer, rtlPlugin],
            }}
        >
            {children}
        </AppRouterCacheProvider>
    );
}