import { Grid } from "@mui/material";
import MainContent from "@/components/dashboard/MainContent";
import { SidebarTabs } from "@/components/dashboard/SidebarTabs";
import {DrawerActionButton} from "@/components/dashboard/DrawerActionButton";
import MobileDrawer from "@/components/dashboard/MobileDrawer";

const MainLayoutDashboard = () => {
    return (
        <Grid
            container
            sx={{
                minHeight: "100vh",
            }}
        >
            {/* Sidebar */}
            <Grid
                size={{ xs: 0, sm: 1 }}
                sx={{
                    display: { xs: "none", sm: "block" },
                    backgroundColor: "#000127",
                    borderLeft: "1px solid rgba(255,255,255,0.08)",
                    py: 3,
                    px: 1,
                }}
            >
                <SidebarTabs />
            </Grid>

            {/* Main */}
            <Grid
                size={{ xs: 12, sm: 11 }}
                sx={{
                    backgroundColor: "#090909",
                    color: "#fff",
                    p: { xs: 2, sm: 3, md: 4 },
                }}
            >
                <MainContent />
            </Grid>

            {/* Mobile Menu */}
            <DrawerActionButton />
            <MobileDrawer />
        </Grid>
    );
};

export default MainLayoutDashboard;
