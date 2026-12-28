"use client";

import { Box, Fab } from "@mui/material";
import { MenuRounded } from "@mui/icons-material";
import { red } from "@mui/material/colors";
import { useContext } from "react";

import { TabContext } from "@/context/TabContext";

export const DrawerActionButton = () => {
    const { setDrawerOpen } = useContext(TabContext);

    return (
        <Box
            sx={{
                display: { xs: "block", sm: "none" },
                position: "fixed",
                top: 12,
                left: 12,
                zIndex: (theme) => theme.zIndex.drawer + 1,
            }}
        >
            <Fab
                aria-label="باز کردن منو"
                size="medium"
                sx={{
                    backgroundColor: red[800],
                    color: "#fff",
                    "&:hover": {
                        backgroundColor: red[900],
                    },
                }}
                onClick={() => setDrawerOpen(true)}
            >
                <MenuRounded />
            </Fab>
        </Box>
    );
};
