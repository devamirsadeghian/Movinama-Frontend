"use client";

import { Tabs, Tab, Tooltip } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useContext } from "react";

import { TabContext } from "@/context/TabContext";
import { dashboardTabs } from "@/features/dashboard/constants/dashboard-tabs";

export const SidebarTabs = () => {
    const {
        pageNumber,
        handlePageNumber,
        setDrawerOpen,
    } = useContext(TabContext);

    return (
        <Tabs
            orientation="vertical"
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            value={pageNumber}
            onChange={handlePageNumber}
            sx={{
                "& .MuiTabs-indicator": {
                    display: "none",
                },

                "& .MuiTab-root": {
                    width: "100%",
                    minWidth: 60,
                    minHeight: 58,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    borderRadius: "14px",
                    color: grey[500],
                    backgroundColor: grey[800],
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    mb: 1,
                    px: 1,
                    transition: "all 0.25s ease",
                },

                "& .MuiTab-root.Mui-selected": {
                    backgroundColor: "#dc2626",
                    color: "#fff",
                    fontWeight: 700,
                    boxShadow: "0 4px 14px rgba(220, 38, 38, 0.25)",

                    "& .MuiTab-iconWrapper": {
                        color: "#fff",
                    },

                    "&:hover": {
                        backgroundColor: "#b91c1c",
                    },
                },
            }}
        >
            {dashboardTabs.map((tab) => (
                <Tooltip key={tab.id} title={tab.label} placement="left">
                    <Tab
                        {...tab}
                        label=""
                        iconPosition="top"
                        onClick={() => setDrawerOpen(false)}
                        className="text-center"
                    />
                </Tooltip>
            ))}
        </Tabs>
    );
};
