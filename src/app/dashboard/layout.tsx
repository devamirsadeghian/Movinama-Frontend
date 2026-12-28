"use client";

import { useState } from "react";
import { TabContext } from "@/context/TabContext";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [pageNumber, setPageNumber] = useState(0);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const handlePageNumber = (
        event: React.SyntheticEvent,
        newValue: number
    ) => {
        setPageNumber(newValue);
    };

    const handleThemeChange = () => {};

    return (
        <TabContext.Provider
            value={{
                pageNumber,
                handlePageNumber,
                drawerOpen,
                setDrawerOpen,
                handleThemeChange,
            }}
        >
            {children}
        </TabContext.Provider>
    );
}
