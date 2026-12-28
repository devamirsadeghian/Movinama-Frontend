"use client";

import { Suspense } from "react";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import themes from "@/theme/themes";
import ToastProvider from "@/components/providers/ToastProvider";
import StoreProvider from "@/store/StoreProvider";

export default function Providers({
                                      children,
                                  }: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={null}>
            <StoreProvider>
                <ThemeProvider theme={themes}>
                    <CssBaseline />
                    {children}
                    <ToastProvider />
                </ThemeProvider>
            </StoreProvider>
        </Suspense>
    );
}
