"use client";

import { createContext } from "react";

export const TabContext = createContext({
    pageNumber: 0,
    handlePageNumber: (event: React.SyntheticEvent, newValue: number) => {},
    drawerOpen: false,
    setDrawerOpen: (open: boolean) => {},
    handleThemeChange: () => {},
});
