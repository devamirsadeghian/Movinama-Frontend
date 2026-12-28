"use client";

import { Drawer, Box } from "@mui/material";
import { useContext } from "react";

import { TabContext } from "@/context/TabContext";
import { SidebarTabs } from "./SidebarTabs";

export default function MobileDrawer() {
    const { drawerOpen, setDrawerOpen } = useContext(TabContext);

    return (
        <Drawer
            anchor="left"
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            sx={{
                display: { xs: "block", sm: "none" },
                "& .MuiDrawer-paper": {
                    width: 260,
                    backgroundColor: "#111",
                    color: "#fff",
                    borderLeft: "1px solid rgba(255,255,255,0.08)",
                    p: 2,
                },
            }}
        >
            <Box sx={{ mt: 8 }}>
                <SidebarTabs />
            </Box>
        </Drawer>
    );
}
